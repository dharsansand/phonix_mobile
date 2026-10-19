import {
  Injectable,
  Dependencies,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';

@Injectable()
@Dependencies(
  getModelToken('Order'),
  getModelToken('Stock'),
  getModelToken('Cart'),
)
export class OrderService {
  constructor(orderModel, stockModel, cartModel) {
    this.orderModel = orderModel;
    this.stockModel = stockModel;
    this.cartModel = cartModel;
  }

  // 🟢 Helper to generate unique human-readable order ID
  async generateOrderId() {
    let orderId = '';
    let exists = true;
    let attempts = 0;
    while (exists && attempts < 10) {
      const random = Math.floor(100000 + Math.random() * 900000);
      orderId = `KC-${random}`;
      const found = await this.orderModel.findOne({ orderId }).lean();
      if (!found) {
        exists = false;
      }
      attempts++;
    }
    if (exists) {
      orderId = `KC-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 90)}`;
    }
    return orderId;
  }

  // 🟢 1. CREATE NEW ORDER (Place Order)
  async createOrder(orderData) {
    const {
      customerId,
      items,
      deliveryAddress,
      paymentMethod = 'cod',
    } = orderData;

    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }

    if (!deliveryAddress || !deliveryAddress.name || !deliveryAddress.phone) {
      throw new BadRequestException('Valid delivery address is required');
    }

    // Server-side verification of items, prices, and stock
    const verifiedItems = [];
    let serverSubtotal = 0;

    for (const it of items) {
      const qty = Math.max(1, Number(it.quantity || 1));
      let itemPrice = Number(it.price || 0);

      if (it.stockId) {
        const stockRecord = await this.stockModel.findById(it.stockId);
        if (!stockRecord) {
          throw new BadRequestException(
            `Stock item "${it.name || it.stockId}" is no longer available.`,
          );
        }
        if (stockRecord.quantity < qty) {
          throw new BadRequestException(
            `Insufficient stock for "${it.name || 'item'}". Only ${stockRecord.quantity} left in stock.`,
          );
        }
        if (stockRecord.price !== undefined && stockRecord.price !== null) {
          itemPrice = Number(stockRecord.price);
        }
      }

      const itemTotal = itemPrice * qty;
      serverSubtotal += itemTotal;

      verifiedItems.push({
        productId: it.productId,
        stockId: it.stockId,
        variantId: it.variantId || null,
        name: it.name,
        slug: it.slug || '',
        colour: it.colour || '',
        capacity: it.capacity || '',
        unit: it.unit || 'no',
        image: it.image || '',
        price: itemPrice,
        quantity: qty,
        totalPrice: itemTotal,
      });
    }

    // Calculate delivery fee and GST on server side
    const serverDeliveryFee = serverSubtotal > 1500 || serverSubtotal === 0 ? 0 : 99;
    const serverTax = Math.round(serverSubtotal * 0.05);
    const serverTotalAmount = serverSubtotal + serverDeliveryFee + serverTax;

    const orderId = await this.generateOrderId();

    const newOrder = new this.orderModel({
      orderId,
      customerId: customerId || null,
      items: verifiedItems,
      deliveryAddress: {
        name: deliveryAddress.name,
        phone: deliveryAddress.phone,
        email: deliveryAddress.email || '',
        streetAddress:
          deliveryAddress.streetAddress || deliveryAddress.address || '',
        city: deliveryAddress.city,
        state: deliveryAddress.state || 'Tamil Nadu',
        pincode: deliveryAddress.pincode,
      },
      subtotal: serverSubtotal,
      deliveryFee: serverDeliveryFee,
      tax: serverTax,
      totalAmount: serverTotalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      orderStatus: 'placed',
    });

    const savedOrder = await newOrder.save();

    // Decrement stock atomically
    try {
      for (const it of verifiedItems) {
        if (it.stockId) {
          await this.stockModel.findOneAndUpdate(
            { _id: it.stockId, quantity: { $gte: it.quantity } },
            { $inc: { quantity: -it.quantity } },
          );
        }
      }
    } catch (stockErr) {
      console.error('Stock decrement error:', stockErr);
    }

    // Clear Customer's Cart in MongoDB
    if (customerId) {
      try {
        await this.cartModel.findOneAndUpdate(
          { customerId },
          { items: [], totalItems: 0, totalAmount: 0 },
        );
      } catch (cartErr) {
        console.error('Cart clear error:', cartErr);
      }
    }

    return {
      message: 'Order placed successfully',
      orderId: savedOrder.orderId,
      order: savedOrder,
    };
  }

  // 🟢 2. GET ALL ORDERS FOR SPECIFIC CUSTOMER
  async findCustomerOrders(customerId) {
    return await this.orderModel
      .find({ customerId, isDeleted: false })
      .sort({ createdAt: -1 })
      .lean();
  }

  // 🟢 3. GET SINGLE ORDER DETAILS (By MongoDB _id OR orderId like "KC-729104")
  async findOne(identifier) {
    const cleanId = String(identifier).trim();

    const order = await this.orderModel
      .findOne({
        isDeleted: false,
        $or: [
          { orderId: cleanId },
          {
            _id: cleanId.match(/^[0-9a-fA-F]{24}$/) ? cleanId : null,
          },
        ],
      })
      .lean();

    if (!order) {
      throw new NotFoundException(`Order not found with: ${cleanId}`);
    }

    return order;
  }

  // 🟢 4. ADMIN: GET ALL ORDERS WITH PAGINATION & FILTER
  async findAll(query = {}) {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const filter = { isDeleted: false };

    if (query.status && query.status !== 'all') {
      filter.orderStatus = query.status;
    }

    if (query.search) {
      const searchRegex = new RegExp(String(query.search).trim(), 'i');
      filter.$or = [
        { orderId: searchRegex },
        { 'deliveryAddress.name': searchRegex },
        { 'deliveryAddress.phone': searchRegex },
      ];
    }

    const [orders, total] = await Promise.all([
      this.orderModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      this.orderModel.countDocuments(filter),
    ]);

    return {
      orders,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }

  // 🟢 5. ADMIN: UPDATE ORDER (Order Status, Payment Status, Tracking, Courier)
  async updateStatus(
    id,
    { orderStatus, paymentStatus, trackingNumber, courierPartner },
  ) {
    const order = await this.orderModel.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const previousStatus = order.orderStatus;

    // Update fields
    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus; // 👈 🟢 Saves payment status
    if (trackingNumber !== undefined) order.trackingNumber = trackingNumber;
    if (courierPartner !== undefined) order.courierPartner = courierPartner;

    // If delivered via COD, auto-mark payment as 'paid'
    if (order.orderStatus === 'delivered' && order.paymentMethod === 'cod') {
      order.paymentStatus = 'paid';
    }

    // Auto-restock items if order was cancelled
    if (order.orderStatus === 'cancelled' && previousStatus !== 'cancelled') {
      for (const it of order.items) {
        if (it.stockId) {
          await this.stockModel.findByIdAndUpdate(it.stockId, {
            $inc: { quantity: Number(it.quantity || 1) },
          });
        }
      }
    }

    await order.save();

    return {
      message: 'Order updated successfully',
      order,
    };
  }

  // 🟢 6. ADMIN: SOFT DELETE ORDER
  async delete(id) {
    const order = await this.orderModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!order) throw new NotFoundException('Order not found');
    return { message: 'Order deleted successfully' };
  }
}

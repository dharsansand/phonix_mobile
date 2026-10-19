"use client";

/**
 * SkeletonLoader — Phonix Mobile
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * A collection of shimmer skeleton components for every
 * data-loading state across the app.
 *
 * Exports:
 *  - ProductCardSkeleton        → Single product card placeholder
 *  - ProductSectionSkeleton     → Home page product carousel section
 *  - CatalogueGridSkeleton      → /product page grid
 *  - CartSkeleton               → /cart page
 *  - OrdersSkeleton             → /orders page
 *  - WishlistSkeleton           → /wishlist page
 *  - AdminTableSkeleton         → Admin data tables
 */

import React from "react";
import styles from "./style/skeleton.module.css";

/* ────────────────────────────────────────
   Utility: shimmer wrapper helper
──────────────────────────────────────── */
function Shimmer({ className, style }) {
  return (
    <div
      className={`${styles.skeletonBase} ${className || ""}`}
      style={style}
    />
  );
}

/* ────────────────────────────────────────
   1. Single Product Card Skeleton
──────────────────────────────────────── */
export function ProductCardSkeleton() {
  return (
    <div className={styles.productCardSkeleton}>
      <Shimmer className={styles.skeletonImageBlock} />
      <Shimmer className={styles.skeletonBadge} />
      <Shimmer className={styles.skeletonTitle} />
      <Shimmer className={styles.skeletonTitleShort} />
      <div className={styles.skeletonVariantRow}>
        <Shimmer className={styles.skeletonVariantPill} />
        <Shimmer className={styles.skeletonVariantPill} />
      </div>
      <Shimmer className={styles.skeletonQtyRow} />
      <div className={styles.skeletonBottomRow}>
        <Shimmer className={styles.skeletonPrice} />
        <Shimmer className={styles.skeletonCartBtn} />
      </div>
    </div>
  );
}

/* ────────────────────────────────────────
   2. Product Section Skeleton (Home page carousel)
──────────────────────────────────────── */
export function ProductSectionSkeleton({ count = 4 }) {
  return (
    <section
      style={{
        padding: "60px 0",
        background:
          "linear-gradient(180deg, #050d1a 0%, #030a14 100%)",
      }}
    >
      <div className={styles.productSectionSkeleton}>
        {/* Header */}
        <div className={styles.skeletonSectionHeader}>
          <div className={styles.skeletonHeadingGroup}>
            <Shimmer className={styles.skeletonTagLine} />
            <Shimmer className={styles.skeletonH2} />
          </div>
        </div>

        {/* Category tabs */}
        <div className={styles.skeletonTabRow}>
          {[100, 90, 110, 80, 95].map((w, i) => (
            <Shimmer
              key={i}
              className={styles.skeletonTabPill}
              style={{ width: w }}
            />
          ))}
        </div>

        {/* Card carousel */}
        <div className={styles.skeletonCarouselTrack}>
          {Array.from({ length: count }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────
   3. Product Catalogue Grid Skeleton (/product page)
──────────────────────────────────────── */
export function CatalogueGridSkeleton({ count = 8 }) {
  return (
    <div className={styles.catalogueSkeletonWrapper}>
      {/* Toolbar */}
      <div className={styles.catalogueSkeletonToolbar}>
        <Shimmer className={styles.skeletonSearchBar} />
        <Shimmer className={styles.skeletonFilterBtn} />
        <Shimmer className={styles.skeletonFilterBtn} />
      </div>

      {/* Grid */}
      <div className={styles.catalogueSkeletonGrid}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={styles.catalogueCardSkeleton}>
            <Shimmer className={styles.catalogueImgSkeleton} />
            <Shimmer className={styles.skeletonBadge} />
            <Shimmer className={styles.skeletonTitle} />
            <Shimmer className={styles.skeletonTitleShort} />
            <div className={styles.skeletonVariantRow}>
              <Shimmer className={styles.skeletonVariantPill} />
              <Shimmer className={styles.skeletonVariantPill} />
            </div>
            <div className={styles.skeletonBottomRow}>
              <Shimmer className={styles.skeletonPrice} />
              <Shimmer className={styles.skeletonCartBtn} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────
   4. Cart Page Skeleton
──────────────────────────────────────── */
export function CartSkeleton({ itemCount = 3 }) {
  return (
    <div className={styles.cartSkeletonWrapper}>
      {/* Cart items list */}
      <div className={styles.cartItemsSkeleton}>
        {Array.from({ length: itemCount }).map((_, i) => (
          <div key={i} className={styles.cartItemSkeleton}>
            <Shimmer className={styles.cartItemImageSkeleton} />
            <div className={styles.cartItemInfoSkeleton}>
              <Shimmer className={styles.skeletonTitle} />
              <Shimmer className={styles.skeletonLineShort} />
              <Shimmer className={styles.skeletonLine} style={{ width: "40%" }} />
              <Shimmer className={styles.skeletonQtyRow} style={{ width: "160px" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Order summary panel */}
      <div className={styles.cartSummarySkeleton}>
        <Shimmer className={styles.skeletonSummaryTitle} />
        <Shimmer className={styles.skeletonSummaryRow} />
        <Shimmer className={styles.skeletonSummaryRow} />
        <Shimmer className={styles.skeletonSummaryRow} />
        <Shimmer
          className={styles.skeletonSummaryRow}
          style={{ height: "1px", background: "rgba(0,210,255,0.1)" }}
        />
        <Shimmer className={styles.skeletonSummaryRow} style={{ width: "70%" }} />
        <Shimmer className={styles.skeletonCheckoutBtn} />
      </div>
    </div>
  );
}

/* ────────────────────────────────────────
   5. Orders Page Skeleton
──────────────────────────────────────── */
export function OrdersSkeleton({ count = 3 }) {
  return (
    <div className={styles.ordersSkeletonWrapper}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={styles.orderCardSkeleton}>
          {/* Top row: order ID + status badge */}
          <div className={styles.orderCardTopRow}>
            <Shimmer className={styles.skeletonOrderId} />
            <Shimmer className={styles.skeletonStatusBadge} />
          </div>

          {/* Meta row: date, amount, etc. */}
          <div className={styles.skeletonOrderMeta}>
            <Shimmer className={styles.skeletonMetaChip} />
            <Shimmer className={styles.skeletonMetaChip} />
            <Shimmer className={styles.skeletonMetaChip} />
          </div>

          <div className={styles.skeletonDivider} />

          {/* Order item preview */}
          <div className={styles.skeletonOrderItem}>
            <Shimmer className={styles.skeletonOrderItemImg} />
            <div className={styles.skeletonOrderItemInfo}>
              <Shimmer className={styles.skeletonTitle} />
              <Shimmer className={styles.skeletonLineShort} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────
   6. Wishlist Page Skeleton
──────────────────────────────────────── */
export function WishlistSkeleton({ count = 6 }) {
  return (
    <div className={styles.wishlistSkeletonWrapper}>
      {/* Page title */}
      <Shimmer className={styles.skeletonH2} style={{ marginBottom: "8px" }} />
      <Shimmer
        className={styles.skeletonTitleShort}
        style={{ marginBottom: "0" }}
      />

      <div className={styles.wishlistSkeletonGrid}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={styles.wishlistCardSkeleton}>
            <Shimmer className={styles.wishlistImgSkeleton} />
            <Shimmer className={styles.skeletonBadge} />
            <Shimmer className={styles.skeletonTitle} />
            <Shimmer className={styles.skeletonTitleShort} />
            <div className={styles.skeletonBottomRow}>
              <Shimmer className={styles.skeletonPrice} />
              <Shimmer className={styles.skeletonCartBtn} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────
   7. Admin Table Skeleton
──────────────────────────────────────── */
export function AdminTableSkeleton({ rows = 6, columns = 5, showImage = true }) {
  return (
    <div className={styles.adminTableSkeleton}>
      {/* Header row */}
      <div className={styles.skeletonTableHeader}>
        {showImage && (
          <Shimmer
            className={styles.skeletonTableHeaderCell}
            style={{ maxWidth: "60px" }}
          />
        )}
        {Array.from({ length: columns }).map((_, i) => (
          <Shimmer key={i} className={styles.skeletonTableHeaderCell} />
        ))}
      </div>

      {/* Data rows */}
      {Array.from({ length: rows }).map((_, ri) => (
        <div key={ri} className={styles.skeletonTableRow}>
          {showImage && <Shimmer className={styles.skeletonTableImgCell} />}
          {Array.from({ length: columns }).map((_, ci) => (
            <Shimmer
              key={ci}
              className={styles.skeletonTableCell}
              style={{ width: ci === 0 ? "60%" : undefined }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────
   Default export — convenience re-export
──────────────────────────────────────── */
export default {
  ProductCard: ProductCardSkeleton,
  ProductSection: ProductSectionSkeleton,
  CatalogueGrid: CatalogueGridSkeleton,
  Cart: CartSkeleton,
  Orders: OrdersSkeleton,
  Wishlist: WishlistSkeleton,
  AdminTable: AdminTableSkeleton,
};

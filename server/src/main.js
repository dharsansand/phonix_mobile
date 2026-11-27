import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  const allowedOrigins = [
    'https://phonix-mobile.vercel.app',
    'https://www.phonixmobile.store',
    'https://phonixmobile.store',
  ];

  // CORS Configuration
  app.enableCors({
    origin: (origin, callback) => {
      // Allow mobile apps / Postman (no origin)
      if (!origin) return callback(null, true);

      // Allow any localhost, 127.0.0.1, or local network IP (for Expo Web & Phone)
      if (
        origin.startsWith('http://localhost:') ||
        origin.startsWith('http://127.0.0.1:') ||
        origin.startsWith('http://192.168.') ||
        allowedOrigins.includes(origin)
      ) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`), false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  const port = process.env.PORT || 5000;
  await app.listen(port, '0.0.0.0');
  console.log(`🚀 Server running on port ${port}`);
}
bootstrap();

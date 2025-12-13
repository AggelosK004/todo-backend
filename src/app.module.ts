import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        
        // 1. Get the URL
        const dbUrl = configService.get<string>('DATABASE_URL');
        
        // 2. Check environment (Safety Check)
        const nodeEnv = configService.get<string>('NODE_ENV');
        
        // Logic: It is "Local" if:
        // A) There is no URL set (Local defaults)
        // B) The URL says "localhost" or "127.0.0.1"
        // C) We are NOT in 'production' mode
        const isLocal = !dbUrl || dbUrl.includes('localhost') || dbUrl.includes('127.0.0.1') || nodeEnv !== 'production';

        return {
          type: 'postgres',
          url: dbUrl,
          
          // 👇 KEY FIX: autoLoadEntities prevents "Table not found" errors
          autoLoadEntities: true, 
          synchronize: true, // ⚠️ Set to false in real production to avoid data loss
          
          // 3. SSL Logic (Fixes "Self-signed certificate" error on Render)
          ssl: isLocal ? false : { rejectUnauthorized: false },
        };
      },
    }),

    AuthModule,
    UsersModule,
    TasksModule,
  ],
})
export class AppModule {}
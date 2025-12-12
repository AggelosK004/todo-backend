import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // 1. Load .env file
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Database Connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'), // Reads from Render Env Vars
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // Only for development/first deployment
        ssl: {
          rejectUnauthorized: false, // Required for Neon.tech
        },
      }),
    }),

    AuthModule,
    UsersModule,
    TasksModule,
  ],
})
export class AppModule {}
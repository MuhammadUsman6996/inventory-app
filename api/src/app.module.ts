import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import dataSource from "./data-source.js"
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthController } from './health/health.controller.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
imports: [TypeOrmModule.forRoot(dataSource.options)],
  
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}

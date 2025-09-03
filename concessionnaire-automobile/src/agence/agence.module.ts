/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { Agence } from './entities/agence.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgenceController } from './controllers/agence.controller';
import { AgenceService } from './services/agence.service';

@Module({
  imports: [TypeOrmModule.forFeature([Agence])],
  controllers: [AgenceController],
  providers: [AgenceService],
  exports:[TypeOrmModule]
})
export class AgenceModule {}

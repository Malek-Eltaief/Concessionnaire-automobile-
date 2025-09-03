import { Module } from '@nestjs/common';
import { RDV } from './entities/rdv.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RdvController } from './controllers/rdv.controller';
import { RdvService } from './services/rdv.service';

@Module({
  imports: [TypeOrmModule.forFeature([RDV])],
  controllers: [RdvController],
  providers: [RdvService],
})
export class RdvModule {}

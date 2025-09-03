/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicule } from './entities/vehicule.entity';
import { VehiculeController } from './controllers/vehicule.controller';
import { VehiculeService } from './services/vehicule.service';

@Module({
    imports: [TypeOrmModule.forFeature([Vehicule])],
    controllers: [VehiculeController],
    providers: [VehiculeService],
    exports:[TypeOrmModule, VehiculeService], 
})
export class VehiculeModule {}

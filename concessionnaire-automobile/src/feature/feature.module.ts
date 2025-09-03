/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { Feature } from './entities/feature.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeatureController } from './controllers/feature.controller';
import { FeatureService } from './services/feature.service';

@Module({
    imports: [TypeOrmModule.forFeature([Feature])],
    controllers: [FeatureController],
    providers: [FeatureService],
})
export class FeatureModule {}

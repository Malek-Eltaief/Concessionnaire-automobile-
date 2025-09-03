/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { ClientModule } from 'src/client/client.module';
import { VehiculeModule } from 'src/véhicule/vehicule.module';


@Module({
  imports:[ClientModule, VehiculeModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}

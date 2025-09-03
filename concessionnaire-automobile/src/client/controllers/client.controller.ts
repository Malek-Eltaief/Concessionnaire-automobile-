import { Controller, Get, Param } from '@nestjs/common';
import { ClientService } from '../services/client.service';

@Controller('client')
export class ClientController {
  constructor(private clientService: ClientService) {}

  @Get(':id')
  async getClientVehicles(@Param('id') id: string) {
    return this.clientService.getClientById(id);
  }
}

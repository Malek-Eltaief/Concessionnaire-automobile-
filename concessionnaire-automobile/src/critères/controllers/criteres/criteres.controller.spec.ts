import { Test, TestingModule } from '@nestjs/testing';
import { CriteresController } from './criteres.controller';

describe('CriteresController', () => {
  let controller: CriteresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CriteresController],
    }).compile();

    controller = module.get<CriteresController>(CriteresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

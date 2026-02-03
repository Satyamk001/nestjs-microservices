import { Test, TestingModule } from '@nestjs/testing';
import { CatelogController } from './catelog.controller';
import { CatelogService } from './catelog.service';

describe('CatelogController', () => {
  let catelogController: CatelogController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CatelogController],
      providers: [CatelogService],
    }).compile();

    catelogController = app.get<CatelogController>(CatelogController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(catelogController.getHello()).toBe('Hello World!');
    });
  });
});

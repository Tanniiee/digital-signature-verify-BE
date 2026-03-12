import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { VerifyService } from './verify.service';

@Controller('verify')
export class VerifyController {
  constructor(private readonly verifyService: VerifyService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async verify(@UploadedFile() file: Express.Multer.File) {
    return this.verifyService.verifyFile(file);
  }
}

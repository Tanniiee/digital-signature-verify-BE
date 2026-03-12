import { Injectable } from '@nestjs/common';
import axios from 'axios';
import FormData from 'form-data';

@Injectable()
export class VerifyService {
  async verifyFile(file: Express.Multer.File) {
    const form = new FormData();

    form.append('file', file.buffer, file.originalname);

    const response = await axios.post(
      'https://neac.gov.vn/vi/Home/VerifyFileByNeac',
      form,
      { headers: form.getHeaders() },
    );

    return response.data;
  }
}

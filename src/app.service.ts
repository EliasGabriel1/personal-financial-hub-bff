import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  get(): string {
    return 'O sistema de controle financeiro pessoal está funcionando !';
  }
}

import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'rifu-store-api',
      stage: 'starter',
      message: 'API is running. Business modules are not implemented yet.',
      timestamp: new Date().toISOString(),
    };
  }
}

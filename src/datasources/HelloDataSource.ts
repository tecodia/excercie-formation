import { PrismaClient } from '@prisma/client';

export class HelloDataSource {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async getHello() {
    return await this.prisma.hello.findFirst();
  }
}

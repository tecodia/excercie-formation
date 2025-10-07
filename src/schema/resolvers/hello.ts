import { HelloDataSource } from '../../datasources/HelloDataSource.js';

export const helloResolvers = {
  Query: {
    hello: async (_parent: any, _args: any, context: any) => {
      const helloDataSource = new HelloDataSource(context.prisma);
      return await helloDataSource.getHello();
    },
  },
};

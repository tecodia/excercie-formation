import { helloResolvers } from './hello.js';

// TODO: Importer vos autres resolvers
// import { productResolvers } from './product.js';
// import { userResolvers } from './user.js';
// import { stockResolvers } from './stock.js';
// import { reviewResolvers } from './review.js';

export const resolvers = {
  Query: {
    ...helloResolvers.Query,
    // TODO: Ajouter vos autres queries ici
    // ...productResolvers.Query,
    // ...userResolvers.Query,
  },

  // TODO: Ajouter vos Mutations
  // Mutation: {
  //   ...productResolvers.Mutation,
  // },

  // TODO: Ajouter vos Subscriptions
  // Subscription: {
  //   ...productResolvers.Subscription,
  // },
};

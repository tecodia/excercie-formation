export const queryTypeDefs = `#graphql
  type Hello {
    id: ID!
    message: String!
  }

  type Query {
    hello: Hello
  }
`;

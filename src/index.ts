// Step 8: Serveur Apollo avec Subscriptions WebSocket
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import { createServer } from 'http';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';
import { typeDefs } from './schema/typeDefs/index.js';
import { resolvers } from './schema/resolvers/index.js';

const PORT = process.env.PORT || 4000;

// Initialisation Prisma et Redis
const prisma = new PrismaClient();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Créer le schéma exécutable
const schema = makeExecutableSchema({ typeDefs, resolvers });

// Créer l'application Express et le serveur HTTP
const app = express();
const httpServer = createServer(app);

// Configurer le serveur WebSocket pour les subscriptions
const wsServer = new WebSocketServer({
  server: httpServer,
  path: '/graphql',
});

// Configurer le serveur WebSocket avec graphql-ws
const serverCleanup = useServer(
  {
    schema,
    context: async () => ({
      prisma,
      redis,
    }),
    onConnect: () => {
      console.log('🔌 Client WebSocket connecté');
    },
    onDisconnect: () => {
      console.log('🔌 Client WebSocket déconnecté');
    },
  },
  wsServer
);

// Créer le serveur Apollo
const server = new ApolloServer({
  schema,
  plugins: [
    // Proper shutdown for the HTTP server
    ApolloServerPluginDrainHttpServer({ httpServer }),

    // Proper shutdown for the WebSocket server
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
});

// Fonction principale pour démarrer le serveur
async function startServer() {
  // Démarrer le serveur Apollo
  await server.start();

  // Appliquer le middleware Express
  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async () => ({
        prisma,
        redis,
      }),
    })
  );

  // Démarrer le serveur HTTP
  httpServer.listen(PORT, () => {
    console.log(`🚀 Serveur GraphQL démarré sur http://localhost:${PORT}/graphql`);
    console.log(`🔌 WebSocket sur ws://localhost:${PORT}/graphql`);
    console.log(`📚 Formation GraphQL - E-commerce API`);
    console.log(`\n✨ Fonctionnalités disponibles :`);
    console.log(`  - Query hello fonctionnelle (exemple)`);
    console.log(`  - Support des subscriptions WebSocket`);
    console.log(`  - Prisma ORM avec PostgreSQL`);
    console.log(`  - Redis pour le cache`);
    console.log(`  - Architecture modulaire (typeDefs, resolvers, datasources)`);

    console.log(`\n💡 Query exemple pour tester :`);
    console.log(`
query TestHello {
  hello {
    id
    message
  }
}
    `);

    console.log(`\n📝 Pour continuer :`);
    console.log(`  1. Ouvrir Apollo Studio sur http://localhost:${PORT}/graphql`);
    console.log(`  2. Tester la query hello ci-dessus`);
    console.log(`  3. Créer vos types Product, User, Stock, Review`);
    console.log(`  4. Implémenter vos queries, mutations et subscriptions`);
  });
}

// Démarrer le serveur avec gestion d'erreur
startServer().catch((err) => {
  console.error('❌ Erreur au démarrage du serveur:', err);
  process.exit(1);
});

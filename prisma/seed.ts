import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Nettoyage
  await prisma.review.deleteMany();
  await prisma.stock.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.hello.deleteMany();

  // Création des utilisateurs
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'alice@example.com',
        name: 'Alice',
      },
    }),
    prisma.user.create({
      data: {
        email: 'bob@example.com',
        name: 'Bob',
      },
    }),
    prisma.user.create({
      data: {
        email: 'charlie@example.com',
        name: 'Charlie',
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Création des produits avec stock
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'MacBook Pro',
        description: 'Laptop puissant pour développeurs',
        price: 2499.99,
        stock: {
          create: {
            quantity: 10,
          },
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'iPhone 15',
        description: 'Dernier smartphone Apple',
        price: 999.99,
        stock: {
          create: {
            quantity: 25,
          },
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'AirPods Pro',
        description: 'Écouteurs sans fil avec réduction de bruit',
        price: 249.99,
        stock: {
          create: {
            quantity: 50,
          },
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'iPad Air',
        description: 'Tablette légère et performante',
        price: 599.99,
        stock: {
          create: {
            quantity: 15,
          },
        },
      },
    }),
    prisma.product.create({
      data: {
        name: 'Apple Watch',
        description: 'Montre connectée',
        price: 399.99,
        stock: {
          create: {
            quantity: 5,
          },
        },
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products with stock`);

  // Création des avis
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        productId: products[0].id,
        userId: users[0].id,
        rating: 5,
        comment: 'Excellent laptop, très rapide !',
      },
    }),
    prisma.review.create({
      data: {
        productId: products[0].id,
        userId: users[1].id,
        rating: 4,
        comment: 'Bon produit mais un peu cher',
      },
    }),
    prisma.review.create({
      data: {
        productId: products[1].id,
        userId: users[2].id,
        rating: 5,
        comment: 'Meilleur téléphone que j\'ai eu',
      },
    }),
    prisma.review.create({
      data: {
        productId: products[2].id,
        userId: users[0].id,
        rating: 5,
        comment: 'Son incroyable',
      },
    }),
    prisma.review.create({
      data: {
        productId: products[3].id,
        userId: users[1].id,
        rating: 4,
        comment: 'Parfait pour dessiner',
      },
    }),
  ]);

  console.log(`✅ Created ${reviews.length} reviews`);

  // Création du Hello d'exemple
  const hello = await prisma.hello.create({
    data: {
      message: 'Bienvenue dans la formation Apollo Server + Prisma !',
    },
  });

  console.log(`✅ Created hello message`);
  console.log('🎉 Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

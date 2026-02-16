// prisma/seed.js
// Données de test à insérer

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Supprimer les données existantes
  await prisma.product.deleteMany();

  // Créer des produits de test
  await prisma.product.createMany({
    data: [
      {
        name: 'Laptop Dell XPS 15',
        price: 2499.99,
        description: 'Ordinateur portable haute performance avec écran 4K',
        inStock: true
      },
      {
        name: 'Souris Logitech MX Master 3',
        price: 49.99,
        description: 'Souris sans fil ergonomique pour professionnels',
        inStock: true
      },
      {
        name: 'Clavier Mécanique RGB',
        price: 129.99,
        description: 'Clavier gaming mécanique avec rétroéclairage RGB',
        inStock: false
      },
      {
        name: 'Écran Samsung 27"',
        price: 349.99,
        description: 'Moniteur 27 pouces QHD 144Hz',
        inStock: true
      },
      {
        name: 'Casque Sony WH-1000XM5',
        price: 399.99,
        description: 'Casque sans fil avec réduction de bruit active',
        inStock: true
      }
    ]
  });

  console.log('✅ Seed terminé : 5 produits créés');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

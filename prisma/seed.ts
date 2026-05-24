import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const warehouse1 = await prisma.warehouse.create({
    data: {
      name: "Chennai Warehouse",
    },
  });

  const warehouse2 = await prisma.warehouse.create({
    data: {
      name: "Bangalore Warehouse",
    },
  });

  const product = await prisma.product.create({
    data: {
      name: "iPhone 15",
    },
  });

  await prisma.inventory.createMany({
    data: [
      {
        productId: product.id,
        warehouseId: warehouse1.id,
        totalUnits: 10,
      },
      {
        productId: product.id,
        warehouseId: warehouse2.id,
        totalUnits: 5,
      },
    ],
  });

  console.log("Database seeded!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
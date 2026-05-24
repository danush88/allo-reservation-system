import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      inventories: {
        include: {
          warehouse: true,
        },
      },
    },
  });

  const formatted = products.map((product) => ({
    id: product.id,
    name: product.name,
    warehouses: product.inventories.map((inv) => ({
      warehouseId: inv.warehouse.id,
      warehouse: inv.warehouse.name,
      available: inv.totalUnits - inv.reservedUnits,
    })),
  }));

  return NextResponse.json(formatted);
}
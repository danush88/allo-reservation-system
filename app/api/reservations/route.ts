import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { productId, warehouseId, quantity } = body;

    const result = await prisma.$transaction(async (tx) => {

      const inventoryRows: any = await tx.$queryRaw`
        SELECT *
        FROM "Inventory"
        WHERE "productId" = ${productId}
        AND "warehouseId" = ${warehouseId}
        FOR UPDATE
      `;

      const inventory = inventoryRows[0];

      if (!inventory) {
        return NextResponse.json(
          { error: "Inventory not found" },
          { status: 404 }
        );
      }

      const available =
        inventory.totalUnits - inventory.reservedUnits;

      if (available < quantity) {
        return NextResponse.json(
          { error: "Not enough stock available" },
          { status: 409 }
        );
      }

      await tx.inventory.update({
        where: {
          id: inventory.id,
        },
        data: {
          reservedUnits: {
            increment: quantity,
          },
        },
      });

      const reservation = await tx.reservation.create({
        data: {
          productId,
          warehouseId,
          quantity,
          status: "PENDING",
          expiresAt: new Date(
            Date.now() + 10 * 60 * 1000
          ),
        },
      });

      return reservation;
    });

    return NextResponse.json(result);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
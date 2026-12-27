
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Count records that would be updated.
  const total = await prisma.salesItem.count({
    where: {
      sellingPrice: null,
    },
  });

  // Display up to 100 affected records without changing anything.
  const rows = await prisma.salesItem.findMany({
    where: {
      sellingPrice: null,
    },
    select: {
      id: true,
      productId: true,
      unitPrice: true,
      sellingPrice: true,
    },
    orderBy: {
      id: "asc",
    },
    take: 100,
  });

  console.log(`Total records with NULL sellingPrice: ${total}`);
  console.log(`Showing ${rows.length} records for preview:`);

  console.table(
    rows.map((row) => ({
      id: row.id,
      productId: row.productId,
      unitPrice: row.unitPrice,
      currentSellingPrice: row.sellingPrice,
      calculatedSellingPrice:
        Math.round((row.unitPrice * 1.1 + Number.EPSILON) * 100) / 100,
    })),
  );

  if (total > rows.length) {
    console.log(`There are ${total - rows.length} additional records not shown.`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

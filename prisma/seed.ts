import { PrismaClient } from "@prisma/client";
import { sampleProducts } from "../src/types/product";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Seed Admin User
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@situscom.com" },
    update: {},
    create: {
      email: "admin@situscom.com",
      name: "SitusCom Admin",
      password: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`Admin user seeded: ${admin.email}`);

  // Seed Products
  for (const productData of sampleProducts) {
    const product = await prisma.product.upsert({
      where: { slug: productData.slug },
      update: {}, 
      create: {
        slug: productData.slug,
        name: productData.name,
        description: productData.description,
        longDescription: productData.longDescription,
        price: productData.price,
        currency: productData.currency,
        thumbnail: productData.thumbnail,
        fileKey: productData.fileKey,
        demoUrl: productData.demoUrl,
        techStack: JSON.stringify(productData.techStack),
        category: productData.category,
        features: JSON.stringify(productData.features),
        serverRequirements: productData.serverRequirements,
        isActive: productData.isActive,
        downloads: productData.downloads,
      },
    });
    console.log(`Product seeded: ${product.name}`);
  }

  console.log("Seed finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

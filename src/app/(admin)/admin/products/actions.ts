"use server";

import { prisma } from "@/lib/prisma";
import { uploadFileToR2 } from "@/lib/s3";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const price = parseInt(formData.get("price") as string, 10);
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const fileKey = formData.get("fileKey") as string;
  
  const thumbnailFile = formData.get("thumbnail") as File;

  let thumbnailUrl = "/images/placeholder.png";

  if (thumbnailFile && thumbnailFile.size > 0) {
    // Upload image to R2
    thumbnailUrl = await uploadFileToR2(thumbnailFile, "products/thumbnails");
  }

  // Create simple slug
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

  await prisma.product.create({
    data: {
      name,
      slug,
      price,
      category,
      description,
      thumbnail: thumbnailUrl,
      fileKey,
      techStack: "[]",
      features: "[]",
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/store");
}

export async function deleteProduct(formData: FormData) {
  const id = formData.get("id") as string;
  
  await prisma.product.delete({
    where: { id },
  });

  revalidatePath("/admin/products");
  revalidatePath("/store");
}

"use server";

import { prisma } from "@/lib/prisma";
import { uploadFileToR2 } from "@/lib/s3";
import { revalidatePath } from "next/cache";

export async function createPortfolio(formData: FormData) {
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  
  const imageFile = formData.get("image") as File;
  let imageUrl = "/images/placeholder.png";

  if (imageFile && imageFile.size > 0) {
    imageUrl = await uploadFileToR2(imageFile, "portfolio/images");
  }

  await prisma.portfolio.create({
    data: {
      title,
      category,
      description,
      content,
      imageUrl,
      isActive: true,
    },
  });

  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
}

export async function togglePortfolioStatus(id: string, isActive: boolean) {
  await prisma.portfolio.update({
    where: { id },
    data: { isActive },
  });
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
}

export async function deletePortfolio(id: string) {
  await prisma.portfolio.delete({
    where: { id },
  });
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
}

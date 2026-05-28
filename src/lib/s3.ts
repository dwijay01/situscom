import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const accountId = process.env.R2_ACCOUNT_ID || "demo_account";
const accessKeyId = process.env.R2_ACCESS_KEY_ID || "demo_key";
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || "demo_secret";

export const s3Client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

export const BUCKET_NAME = process.env.R2_BUCKET_NAME || "situscom-store";

export async function generatePresignedDownloadUrl(fileKey: string, expiresInSeconds: number = 300) {
  // If R2 credentials aren't set, return a mock URL for demo purposes
  if (!process.env.R2_ACCOUNT_ID) {
    return `https://demo.situscom.com/download-mock?file=${encodeURIComponent(fileKey)}`;
  }

  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: fileKey,
  });

  return await getSignedUrl(s3Client, command, { expiresIn: expiresInSeconds });
}

export async function uploadFileToR2(file: File, folder: string): Promise<string> {
  if (!process.env.R2_ACCOUNT_ID) {
    // Return a dummy placeholder image if R2 is not configured
    return `https://via.placeholder.com/800x600?text=${encodeURIComponent(file.name)}`;
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  // Create a unique filename
  const uniquePrefix = Date.now() + "-" + Math.round(Math.random() * 1e9);
  const fileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_"); // sanitize
  const fileKey = `${folder}/${uniquePrefix}-${fileName}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: fileKey,
    Body: buffer,
    ContentType: file.type,
  });

  await s3Client.send(command);

  // Return the public URL
  // You need to configure a custom domain or R2.dev domain for public access
  const publicUrl = process.env.R2_PUBLIC_URL || `https://pub-${process.env.R2_ACCOUNT_ID}.r2.dev`;
  return `${publicUrl}/${fileKey}`;
}

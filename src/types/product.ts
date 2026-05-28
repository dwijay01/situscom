// Product type definitions for the SitusCom Digital Store

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  currency: string;
  thumbnail: string;
  fileKey: string;
  demoUrl?: string;
  techStack: string[];
  category: string;
  features: string[];
  serverRequirements?: string;
  isActive: boolean;
  downloads: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductCardProps {
  product: Product;
}

export type ProductCategory =
  | "All"
  | "Web App"
  | "Mobile App"
  | "AI / ML"
  | "Bot"
  | "SaaS"
  | "Enterprise";

// Sample product data for seeding and development
export const sampleProducts: Product[] = [
  {
    id: "1",
    slug: "hris-face-recognition",
    name: "HRIS + Face Recognition",
    description:
      "Sistem HRIS lengkap dengan modul absensi face recognition, payroll, cuti, dan dashboard analytics.",
    longDescription:
      "Sistem Human Resource Information System (HRIS) terintegrasi dengan teknologi pengenalan wajah untuk absensi karyawan. Fitur lengkap meliputi: manajemen karyawan, payroll otomatis, manajemen cuti & izin, performance review, rekrutmen, training management, serta dashboard analytics real-time. Dibangun dengan arsitektur modern dan scalable.",
    price: 2500000,
    currency: "IDR",
    thumbnail: "/images/products/hris.png",
    fileKey: "products/hris-face-recognition-v2.zip",
    demoUrl: "https://demo.situscom.com/hris",
    techStack: ["Next.js", "TypeScript", "Python", "TensorFlow", "PostgreSQL", "Docker"],
    category: "Enterprise",
    features: [
      "Face Recognition Attendance",
      "Payroll Automation",
      "Leave Management",
      "Performance Review",
      "Dashboard Analytics",
      "Multi-branch Support",
      "REST API",
      "Docker Ready",
    ],
    serverRequirements:
      "Node.js 18+, Python 3.10+, PostgreSQL 15+, Redis, Min 4GB RAM",
    isActive: true,
    downloads: 127,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-11-01"),
  },
  {
    id: "2",
    slug: "whatsapp-chatbot-ai",
    name: "WhatsApp AI Chatbot",
    description:
      "Chatbot WhatsApp cerdas dengan AI/NLP untuk customer service otomatis, auto-reply, dan broadcast.",
    longDescription:
      "Chatbot WhatsApp berbasis AI yang mampu melayani customer secara otomatis 24/7. Dilengkapi Natural Language Processing (NLP) untuk memahami pertanyaan customer, auto-reply template, broadcast manager, session management, dan integrasi dengan CRM/ERP. Support multi-device dan multi-operator.",
    price: 1800000,
    currency: "IDR",
    thumbnail: "/images/products/chatbot.png",
    fileKey: "products/whatsapp-chatbot-ai-v3.zip",
    demoUrl: "https://demo.situscom.com/chatbot",
    techStack: ["Node.js", "TypeScript", "OpenAI", "Redis", "MongoDB", "WhatsApp API"],
    category: "Bot",
    features: [
      "AI-Powered Replies",
      "Multi-Device Support",
      "Broadcast Manager",
      "Session Management",
      "CRM Integration",
      "Analytics Dashboard",
      "Auto-Greeting",
      "Template Messages",
    ],
    serverRequirements: "Node.js 18+, MongoDB 6+, Redis, Min 2GB RAM",
    isActive: true,
    downloads: 203,
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-12-15"),
  },
  {
    id: "3",
    slug: "ecommerce-marketplace",
    name: "E-Commerce Marketplace",
    description:
      "Platform marketplace multi-vendor dengan payment gateway Midtrans, dashboard seller, dan admin panel.",
    longDescription:
      "Platform e-commerce marketplace siap pakai dengan arsitektur multi-vendor. Fitur: product management, keranjang belanja, checkout dengan Midtrans, dashboard seller, admin panel, review system, wishlist, notification system, dan SEO optimization. Responsive design untuk mobile dan desktop.",
    price: 3000000,
    currency: "IDR",
    thumbnail: "/images/products/ecommerce.png",
    fileKey: "products/ecommerce-marketplace-v4.zip",
    demoUrl: "https://demo.situscom.com/marketplace",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Midtrans", "Cloudflare R2"],
    category: "Web App",
    features: [
      "Multi-Vendor Support",
      "Midtrans Integration",
      "Seller Dashboard",
      "Admin Panel",
      "Review System",
      "Real-time Notifications",
      "SEO Optimized",
      "Responsive Design",
    ],
    serverRequirements: "Node.js 18+, PostgreSQL 15+, Redis, Min 4GB RAM",
    isActive: true,
    downloads: 89,
    createdAt: new Date("2024-05-20"),
    updatedAt: new Date("2025-01-10"),
  },
  {
    id: "4",
    slug: "pos-inventory-system",
    name: "POS & Inventory System",
    description:
      "Sistem kasir dan manajemen inventori dengan barcode scanner, multi-cabang, dan laporan keuangan.",
    longDescription:
      "Point of Sale (POS) dan sistem manajemen inventori all-in-one. Fitur kasir dengan barcode scanner, manajemen stok, multi-cabang, transfer antar gudang, purchase order, supplier management, laporan keuangan, dan laba rugi. Termasuk mobile app untuk stock opname.",
    price: 2000000,
    currency: "IDR",
    thumbnail: "/images/products/pos.png",
    fileKey: "products/pos-inventory-v2.zip",
    demoUrl: "https://demo.situscom.com/pos",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "React Native"],
    category: "Enterprise",
    features: [
      "Barcode Scanner",
      "Multi-Branch Support",
      "Purchase Order",
      "Financial Reports",
      "Stock Transfer",
      "Mobile App (Stock Opname)",
      "Supplier Management",
      "Profit & Loss Report",
    ],
    serverRequirements: "Node.js 18+, PostgreSQL 15+, Min 2GB RAM",
    isActive: true,
    downloads: 156,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-10-05"),
  },
  {
    id: "5",
    slug: "learning-management-system",
    name: "Learning Management System",
    description:
      "Platform e-learning dengan video streaming, quiz engine, sertifikat digital, dan progress tracking.",
    longDescription:
      "Sistem manajemen pembelajaran (LMS) lengkap untuk institusi pendidikan atau korporat. Fitur: video streaming (HLS), quiz & exam engine, sertifikat digital otomatis, progress tracking, discussion forum, gamification (badges & leaderboard), instructor dashboard, dan reporting analytics.",
    price: 2200000,
    currency: "IDR",
    thumbnail: "/images/products/lms.png",
    fileKey: "products/lms-v3.zip",
    demoUrl: "https://demo.situscom.com/lms",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "FFmpeg", "Redis"],
    category: "SaaS",
    features: [
      "Video Streaming (HLS)",
      "Quiz & Exam Engine",
      "Digital Certificates",
      "Progress Tracking",
      "Discussion Forum",
      "Gamification",
      "Instructor Dashboard",
      "Analytics & Reports",
    ],
    serverRequirements:
      "Node.js 18+, PostgreSQL 15+, Redis, FFmpeg, Min 4GB RAM",
    isActive: true,
    downloads: 74,
    createdAt: new Date("2024-06-12"),
    updatedAt: new Date("2025-02-01"),
  },
  {
    id: "6",
    slug: "ai-document-ocr",
    name: "AI Document OCR",
    description:
      "Sistem OCR cerdas untuk ekstraksi data dari KTP, SIM, NPWP, dan dokumen bisnis dengan AI.",
    longDescription:
      "Sistem Optical Character Recognition (OCR) berbasis AI untuk mengekstrak data dari berbagai jenis dokumen: KTP, SIM, NPWP, Paspor, Akta, dan dokumen bisnis lainnya. Menggunakan model deep learning custom yang dioptimasi untuk dokumen Indonesia. API-first architecture, siap diintegrasi ke sistem apapun.",
    price: 3500000,
    currency: "IDR",
    thumbnail: "/images/products/ocr.png",
    fileKey: "products/ai-document-ocr-v2.zip",
    demoUrl: "https://demo.situscom.com/ocr",
    techStack: ["Python", "FastAPI", "TensorFlow", "OpenCV", "Docker", "Redis"],
    category: "AI / ML",
    features: [
      "KTP/SIM/NPWP Extraction",
      "Custom AI Model",
      "REST API",
      "Batch Processing",
      "98%+ Accuracy",
      "Docker Ready",
      "Multi-format Support",
      "Webhook Notifications",
    ],
    serverRequirements:
      "Python 3.10+, CUDA 11+ (GPU recommended), Min 8GB RAM",
    isActive: true,
    downloads: 45,
    createdAt: new Date("2024-08-01"),
    updatedAt: new Date("2025-03-15"),
  },
];

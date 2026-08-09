import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/applications -> Fetch all applications for the table
export async function GET() {
  try {
    const applications = await prisma.scholarshipApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, data: applications });
  } catch (error: any) {
    console.error("Error fetching applications:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data pendaftaran." },
      { status: 500 }
    );
  }
}

// POST /api/applications -> Submit a new application
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, semester, gpa, scholarshipType, documentPath } = body;

    // Basic Validation
    if (!name || !email || !phone || !semester || !gpa || !scholarshipType) {
      return NextResponse.json(
        { success: false, message: "Semua kolom wajib diisi (kecuali dokumen yang sifatnya opsional untuk mock)." },
        { status: 400 }
      );
    }

    if (gpa < 3.0) {
      return NextResponse.json(
        { success: false, message: "IPK tidak memenuhi syarat (minimal 3.00)." },
        { status: 400 }
      );
    }

    const application = await prisma.scholarshipApplication.create({
      data: {
        name,
        email,
        phone,
        semester: Number(semester),
        gpa: Number(gpa),
        scholarshipType,
        documentPath: documentPath || "",
      },
    });

    return NextResponse.json({ success: true, data: application }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating application:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan pendaftaran." },
      { status: 500 }
    );
  }
}

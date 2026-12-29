import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createEnquiry, updateEnquiryStatus } from "@/lib/cms-store";

const createEnquirySchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Phone number is required"),
  sector: z.string().min(2),
  country: z.string().default("UAE"),
  message: z.string().min(5, "Please share a brief note about your requirement"),
  source: z.string().default("website"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry fields" },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry(parsed.data);
    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/enquiries failed:", error);
    return NextResponse.json({ error: "Failed to submit enquiry" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized admin access" }, { status: 401 });
    }

    const body = (await request.json()) as {
      id: string;
      status: "new" | "contacted" | "qualified" | "closed";
    };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "id and status are required" }, { status: 400 });
    }
    await updateEnquiryStatus(body.id, body.status);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/enquiries failed:", error);
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
  }
}

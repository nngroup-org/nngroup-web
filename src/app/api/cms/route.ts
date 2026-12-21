import { NextResponse } from "next/server";
import {
  deleteInsight,
  deleteProduct,
  deleteTestimonial,
  deleteTravelPackage,
  getCMSData,
  updateSettings,
  upsertInsight,
  upsertProduct,
  upsertSector,
  upsertTestimonial,
  upsertTravelPackage,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getCMSData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/cms failed:", error);
    return NextResponse.json({ error: "Failed to load CMS data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { entity, action, payload } = body as {
      entity:
        | "settings"
        | "sector"
        | "product"
        | "travelPackage"
        | "testimonial"
        | "insight";
      action: "upsert" | "delete";
      payload: unknown;
    };

    if (entity === "settings") {
      const updated = await updateSettings(payload as Record<string, string>);
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "sector" && action === "upsert") {
      const updated = await upsertSector(payload as Parameters<typeof upsertSector>[0]);
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "product") {
      if (action === "delete") {
        await deleteProduct((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertProduct(payload as Parameters<typeof upsertProduct>[0]);
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "travelPackage") {
      if (action === "delete") {
        await deleteTravelPackage((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertTravelPackage(
        payload as Parameters<typeof upsertTravelPackage>[0]
      );
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "testimonial") {
      if (action === "delete") {
        await deleteTestimonial((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertTestimonial(
        payload as Parameters<typeof upsertTestimonial>[0]
      );
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "insight") {
      if (action === "delete") {
        await deleteInsight((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertInsight(payload as Parameters<typeof upsertInsight>[0]);
      return NextResponse.json({ ok: true, data: updated });
    }

    return NextResponse.json({ error: "Unsupported CMS operation" }, { status: 400 });
  } catch (error) {
    console.error("POST /api/cms failed:", error);
    return NextResponse.json({ error: "CMS mutation failed" }, { status: 500 });
  }
}

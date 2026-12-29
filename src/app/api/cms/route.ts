import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deleteInsight,
  deleteMadinahItem,
  deleteProduct,
  deleteProperty,
  deleteTestimonial,
  deleteTravelPackage,
  getCMSData,
  syncSeedToSupabase,
  updateSettings,
  upsertCountry,
  upsertInsight,
  upsertMadinahItem,
  upsertProduct,
  upsertProperty,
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
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized admin access" }, { status: 401 });
    }

    const body = await request.json();
    const { entity, action, payload } = body as {
      entity:
        | "settings"
        | "sector"
        | "madinahItem"
        | "property"
        | "product"
        | "travelPackage"
        | "country"
        | "testimonial"
        | "insight"
        | "seed";
      action: "upsert" | "delete" | "sync";
      payload?: unknown;
    };

    if (entity === "seed" && action === "sync") {
      const result = await syncSeedToSupabase();
      return NextResponse.json(result, { status: result.ok ? 200 : 400 });
    }

    if (entity === "settings") {
      const updated = await updateSettings(payload as Record<string, unknown>);
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "sector" && action === "upsert") {
      const updated = await upsertSector(payload as Parameters<typeof upsertSector>[0]);
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "madinahItem") {
      if (action === "delete") {
        await deleteMadinahItem((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertMadinahItem(
        payload as Parameters<typeof upsertMadinahItem>[0]
      );
      return NextResponse.json({ ok: true, data: updated });
    }

    if (entity === "property") {
      if (action === "delete") {
        await deleteProperty((payload as { id: string }).id);
        return NextResponse.json({ ok: true });
      }
      const updated = await upsertProperty(payload as Parameters<typeof upsertProperty>[0]);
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

    if (entity === "country" && action === "upsert") {
      const updated = await upsertCountry(payload as Parameters<typeof upsertCountry>[0]);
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
    return NextResponse.json(
      { error: (error as Error)?.message || "CMS mutation failed" },
      { status: 500 }
    );
  }
}

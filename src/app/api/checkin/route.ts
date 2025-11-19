import { supabase } from "@/supabase";
import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.AUTH_SECRET);

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    // Verificar token (solo admins pueden marcar ingreso)
    const token = req.cookies.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      await jwtVerify(token, secret);
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // 1. Buscar la familia por QR
    const { data: group, error: fetchError } = await supabase
      .from("group")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !group) {
      return NextResponse.json({ error: "QR no encontrado" }, { status: 404 });
    }

    // 2. Evitar marcar dos veces
    if (group.ingreso_registrado) {
      return NextResponse.json(
        { already: true, message: "Ya estaba marcado", group },
        { status: 200 },
      );
    }

    // 3. Marcar ingreso
    const { data: updated, error: updateError } = await supabase
      .from("group")
      .update({
        ingreso_registrado: true,
        ingreso_ultimo_log: new Date().toISOString(),
      })
      .eq("id", group.id)
      .select("*")
      .single();

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        group: updated,
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json(
      {
        error: "Invalid request",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 400 },
    );
  }
}

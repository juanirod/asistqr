// /app/api/assistants/route.ts
import { NextResponse } from "next/server";
import { supabase } from "@/supabase";
import { revalidatePath } from "next/cache";

export async function GET() {
  const { data, error } = await supabase
    .from("group")
    .select("*")
    .order("nombre_familia", { ascending: true }); // opcional

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ assistants: data });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { data, error } = await supabase
      .from("group")
      .insert({
        nombre_familia: body.nombre_familia,
        cantidad: body.cantidad,
        telefono: body.telefono || null,
        cantidad_adultos: body.cantidad_adultos || null,
        cantidad_ninos: body.cantidad_ninos || null,
        condicion_alimentaria: body.condicion_alimentaria || null,
        mesa_principal: body.mesa_principal || null,
        mesa_secundaria: body.mesa_secundaria || null,
        notas: body.notas || null,
        pago_confirmado: body.pago_confirmado ?? false,
        qrdata: body.qrdata || null,
        amigo_lola: body.amigo_lola || null,
      })
      .select("*")
      .single();

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/list");
    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (err) {
    console.error("Internal error:", err);
    return NextResponse.json(
      {
        error: "Invalid request",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 400 },
    );
  }
}

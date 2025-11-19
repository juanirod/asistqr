import { supabase } from "@/supabase";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const body = await req.json();

    const { data, error } = await supabase
      .from("group")
      .update({
        nombre_familia: body.nombre_familia,
        cantidad: body.cantidad,
        telefono: body.telefono ?? null,
        cantidad_adultos: body.cantidad_adultos ?? null,
        cantidad_ninos: body.cantidad_ninos ?? null,
        condicion_alimentaria: body.condicion_alimentaria ?? null,
        mesa_principal: body.mesa_principal ?? null,
        mesa_secundaria: body.mesa_secundaria ?? null,
        notas: body.notas ?? null,
        pago_confirmado: body.pago_confirmado ?? false,
        qrdata: body.qrdata ?? null,
        amigo_lola: body.amigo_lola ?? null,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      console.error("Supabase update error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/list");
    return NextResponse.json({ success: true, data });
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

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const { error } = await supabase.from("group").delete().eq("id", id);

    if (error) {
      console.error("Supabase delete error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/list");
    return NextResponse.json({ success: true });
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

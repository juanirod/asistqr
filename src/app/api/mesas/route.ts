import { NextResponse } from "next/server";
import { supabase } from "@/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("group")
    .select("nombre_familia, mesa_principal, mesa_secundaria");

  if (error) {
    return NextResponse.json(
      { error: "Error fetching data", details: error.message },
      { status: 500 },
    );
  }

  const mesas: Record<string, Array<{ familia: string; tipo: string }>> = {};

  for (const a of data) {
    // Mesa principal
    if (a.mesa_principal) {
      if (!mesas[a.mesa_principal]) mesas[a.mesa_principal] = [];
      mesas[a.mesa_principal].push({
        familia: a.nombre_familia,
        tipo: "Mesa principal",
      });
    }

    // Mesa secundaria
    if (a.mesa_secundaria) {
      if (!mesas[a.mesa_secundaria]) mesas[a.mesa_secundaria] = [];
      mesas[a.mesa_secundaria].push({
        familia: a.nombre_familia,
        tipo: "Mesa secundaria",
      });
    }
  }

  return NextResponse.json(mesas, { status: 200 });
}

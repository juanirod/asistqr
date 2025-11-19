// /app/api/search/route.ts
import { NextResponse } from "next/server";
import { supabase } from "@/supabase";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query");

    if (!query) {
        return NextResponse.json({ error: "query parameter missing" }, { status: 400 });
    }

    // NORMALIZAR QUERY (importante si buscas texto)
    const q = `%${query.toLowerCase()}%`;

    const { data, error } = await supabase
        .from("group")
        .select("*")
        .or(`nombre_familia.ilike.${q},qrdata.ilike.${q},telefono.ilike.${q}`);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ results: data });
}

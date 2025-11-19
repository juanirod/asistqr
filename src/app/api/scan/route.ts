// /app/api/scan/route.ts
import { NextResponse } from "next/server";
import { supabase } from "@/supabase";

export async function GET(req: Request) {
    console.log("Scan API called");
    const { searchParams } = new URL(req.url);
    const qr = searchParams.get("qr");

    if (!qr) return NextResponse.json({ error: "qr missing" }, { status: 400 });

    const { data, error } = await supabase
        .from("group")
        .select("*")
        .eq("qrdata", qr);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });


    return NextResponse.json({ matches: data });
}

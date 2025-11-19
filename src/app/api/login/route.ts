// app/api/login/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";

export async function POST(req: Request) {
    const { password } = await req.json();

    if (!password || password !== process.env.ADMIN_PASSWORD) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.AUTH_SECRET);
    const token = await new SignJWT({ role: "admin" })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("12h")
        .sign(secret);

    const res = NextResponse.json({ success: true });

    res.headers.set(
        "Set-Cookie",
        `auth_token=${token}; Path=/; HttpOnly; Secure; Max-Age=43200; SameSite=Strict`
    );

    return res;
}

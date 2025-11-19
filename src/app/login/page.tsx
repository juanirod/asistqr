// app/login/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleLogin = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      toast.success("Inicio de sesión exitoso");
      router.push("/");
    } else {
      toast.error("Contraseña incorrecta");
    }
  };

  return (
    <main className="p-8 max-w-sm mx-auto flex flex-col items-center h-screen justify-center gap-4">
      <h1 className="font-bold text-xl underline underline-offset-4">
        Iniciar Sesión
      </h1>
      <Input
        type="password"
        className="border p-2"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button
        onClick={handleLogin}
        className="cursor-pointer w-full text-white p-2"
      >
        Ingresar
      </Button>
    </main>
  );
}

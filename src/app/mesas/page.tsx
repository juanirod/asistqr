"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
export type MesaItem = {
  familia: string;
  tipo: "Mesa principal" | "Mesa secundaria";
};

export type MesasResponse = Record<string, MesaItem[]>;
export default function MesasPage() {
  const [mesas, setMesas] = useState<MesasResponse | null>(null);
  async function getMesas(): Promise<MesasResponse> {
    const res = await fetch("/api/mesas");
    if (!res.ok) throw new Error("Failed to fetch mesas");
    return res.json();
  }
  useEffect(() => {
    getMesas().then(setMesas).catch(console.error);
  }, []);

  if (!mesas)
    return (
      <div className="mx-auto max-w-7xl p-6">
        <Link className="mb-4 flex items-center gap-1 text-xs" href="/list">
          <ChevronLeft /> Volver a la lista
        </Link>
        <h1 className="text-2xl font-bold ">Mesas</h1>
        <p className="text-sm text-gray-600 ">
          Seleccione una mesa para ver los detalles.
        </p>
        <div className="flex flex-wrap gap-6 items-center justify-center mt-10">
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="size-40 rounded-full" />
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-7xl p-6">
      <Link className="mb-4 flex items-center gap-1 text-xs" href="/list">
        <ChevronLeft /> Volver a la lista
      </Link>
      <h1 className="text-2xl font-bold ">Mesas</h1>
      <p className="text-sm text-gray-600 ">
        Seleccione una mesa para ver los detalles.
      </p>
      <div className="flex flex-wrap gap-6 items-center justify-center mt-10">
        {Object.entries(mesas).map(([mesa, items]) => (
          <div key={mesa} className=" border-2 shadow-sm rounded-full size-40">
            <Dialog>
              <DialogTrigger className="cursor-pointer bg-primary hover:scale-105 hover:shadow-amber-50/10 hover:shadow-xl w-full h-full flex items-center justify-center rounded-full hover:bg-gray-100 hover:text-black transition">
                <span className="font-semibold text-2xl">{mesa}</span>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Mesa {mesa}</DialogTitle>
                  <DialogDescription>
                    Detalles de la mesa {mesa}.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4">
                  {items.map((item, index) => (
                    <div key={index} className="mb-2">
                      <span className="font-medium">{item.familia}</span>
                      <span className="font-semibold text-xs ml-2">
                        {item.tipo === "Mesa secundaria"
                          ? "Adolescentes/Niños"
                          : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </div>
    </div>
  );
}

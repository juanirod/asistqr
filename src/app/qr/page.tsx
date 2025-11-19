"use client";

import { useState } from "react";
import { IDetectedBarcode, Scanner } from "@yudiel/react-qr-scanner";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
} from "@/components/ui/drawer";
import { Attendee } from "@/app/attendee";
import { Input } from "@/components/ui/input";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function AttendancePage() {
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<Attendee[] | null>(null);
  const [query, setQuery] = useState("");

  const handleScan = async (result: IDetectedBarcode[] | null) => {
    if (!result || loading) return;
    setLoading(true);

    const qrCode = result[0].rawValue;

    const res = await fetch("/api/scan?qr=" + qrCode);
    const data = await res.json();

    setMatches(data.matches || []);
    setLoading(false);
  };

  const handleSearch = async (query: string) => {
    if (loading) return;
    setLoading(true);

    const res = await fetch("/api/search?query=" + encodeURIComponent(query));
    const data = await res.json();

    setMatches(data.results || []);
    setLoading(false);
  };

  const handleCheckIn = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkin", {
        method: "POST",
        body: JSON.stringify({ id }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        toast.success("Asistencia marcada con éxito");
      }
    } catch (error) {
      console.error("Error during check-in:", error);
      toast.error("Error al marcar la asistencia");
    } finally {
      setLoading(false);
      setMatches(null);
    }
  };

  const closeDrawer = () => setMatches(null);

  return (
    <div className="p-6 space-y-6">
      <Link className="mb-4 flex items-center gap-1 text-xs" href="/list">
        <ChevronLeft /> Volver a la lista
      </Link>
      <h1 className="text-xl font-semibold text-center">
        Control de Asistencias
      </h1>

      {/* Scanner */}
      <div className="w-72 h-72 mx-auto rounded-xl overflow-hidden border shadow">
        <Scanner components={{ zoom: true }} onScan={handleScan} />
      </div>
      <div className="flex gap-2 max-w-xl mx-auto w-full">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch(query);
            }
          }}
          placeholder="Buscar por nombre, teléfono o QR"
          className="flex-grow border rounded-l px-4 py-2"
        />
        <Button
          onClick={() => handleSearch(query)}
          disabled={loading}
          className=""
        >
          Buscar
        </Button>
      </div>

      <Drawer open={!!matches} onOpenChange={closeDrawer}>
        <DrawerContent className="max-h-[85vh]">
          <DrawerHeader>
            <DrawerTitle className="text-lg">
              {matches?.length === 1
                ? "Invitado encontrado"
                : `${matches?.length} coincidencias`}
            </DrawerTitle>
          </DrawerHeader>

          <div className="p-4 space-y-4 overflow-y-auto">
            {matches?.map((att) => (
              <div
                key={att.id}
                className="p-4 border rounded-lg shadow-sm space-y-2"
              >
                <div className="flex justify-between items-center">
                  <p className="text-lg font-semibold">{att.nombre_familia}</p>
                  {att.ingreso_registrado ? (
                    <span className="text-sm text-green-600 font-medium">
                      Marcado
                    </span>
                  ) : (
                    <span className="text-sm text-red-600 font-medium">
                      Sin marcar
                    </span>
                  )}
                </div>
                {att.amigo_lola ? (
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>Mesa:</strong> {att.mesa_principal}
                    </p>
                    <p>
                      <strong>Condicion Alimentaria</strong>{" "}
                      {att.condicion_alimentaria || "No especificado"}
                    </p>
                  </div>
                ) : (
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>Personas:</strong> {att.cantidad}
                    </p>
                    <p>
                      <strong>Adultos:</strong> {att.cantidad_adultos}
                    </p>
                    <p>
                      <strong>Niños:</strong> {att.cantidad_ninos || 0}
                    </p>
                    <p>
                      <strong>Teléfono:</strong> {att.telefono || "N/A"}
                    </p>

                    <p className="mt-4 flex items-center gap-2">
                      <strong>Mesa adulto</strong>{" "}
                      <span className="border-blue-800 border-4  size-10 flex items-center justify-center    rounded-full">
                        {att.mesa_principal || "N/A"}
                      </span>
                    </p>
                    <p className="mb-4  flex items-center gap-2">
                      <strong>Mesa niños</strong>{" "}
                      <span className="border-blue-800 border-4 size-10 flex items-center justify-center  rounded-full">
                        {att.mesa_secundaria || "N/A"}
                      </span>
                    </p>
                    <p>
                      <strong>Condicion Alimentaria</strong>{" "}
                      {att.condicion_alimentaria || "N/A"}
                    </p>
                    <p className="text-xs ">QR: {att.qrdata}</p>
                  </div>
                )}

                {!att.ingreso_registrado && (
                  <Button
                    className="w-full mt-2"
                    onClick={() => handleCheckIn(att.id)}
                  >
                    Marcar asistencia
                  </Button>
                )}
              </div>
            ))}
          </div>

          <DrawerFooter>
            <Button variant="outline" onClick={closeDrawer}>
              Cerrar
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

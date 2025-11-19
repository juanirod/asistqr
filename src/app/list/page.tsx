"use client";
import AssistantForm from "@/components/assistantForm";
import TableAssitants from "@/components/tableAssistants";
import { Button } from "@/components/ui/button";
import { QrCode, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Attendee } from "../attendee";

export default function ListPage() {
  const [attendees, setAttendees] = useState<Attendee[] | null>(null);
  const getAttendees = async () => {
    const res = await fetch("/api/assistants", { cache: "no-store" });
    const data = await res.json();
    return data.assistants;
  };

  useEffect(() => {
    getAttendees().then(setAttendees);
  }, []);

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="text-2xl font-bold mb-4">Lista de Asistentes</h1>
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <AssistantForm
          mode="create"
          onSuccess={() => getAttendees().then(setAttendees)}
        />
        <Button asChild variant={"outline"}>
          <Link href="/mesas">
            <Users /> Ver mesas
          </Link>
        </Button>
        <Button asChild variant={"outline"}>
          <Link href="/qr">
            <QrCode /> Escanear QRs
          </Link>
        </Button>
      </div>

      {attendees && (
        <TableAssitants
          data={attendees}
          reloadData={() => getAttendees().then(setAttendees)}
        />
      )}
    </div>
  );
}

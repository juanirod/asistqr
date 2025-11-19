"use client";

import { Attendee } from "@/app/attendee";
import { ColumnDef } from "@tanstack/react-table";
import {
  Check,
  MilkOff,
  PhoneForwardedIcon,
  Salad,
  Vegan,
  WheatOff,
  X,
} from "lucide-react";
import Link from "next/link";
import AssistantForm from "../assistantForm";
import { QR } from "../qr";
import DeleteAssistant from "../DeleteAssistant";
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(value);
};

const getIcon = (value: string) => {
  if (value.toLowerCase().includes("celíaco")) {
    return <WheatOff className="size-4" />;
  }
  if (value.toLowerCase().includes("vegetariano")) {
    return <Salad className="size-4" />;
  }
  if (value.toLowerCase().includes("vegano")) {
    return <Vegan className="size-4" />;
  }
  if (value.toLowerCase().includes("lactosa")) {
    return <MilkOff className="size-4" />;
  }

  return <X />;
};

export const columns = (reloadData: () => void): ColumnDef<Attendee>[] => [
  {
    accessorKey: "nombre_familia",
    header: () => (
      <div className="flex flex-col py-2 pl-4">
        <span className="text-lg">Invitado/s</span>
        <span>Teléfono</span>
      </div>
    ),
    cell: ({ row }) => {
      const nombre = row.getValue("nombre_familia") as string;
      const telefono = row.original.telefono as string;

      return (
        <div className="flex flex-col pl-4">
          <p className="text font-bold">{nombre}</p>
          <Link
            href={`https://wa.me/54${telefono}`}
            target="_blank"
            className="text-xs flex items-center gap-2 text-muted-foregr underline underline-offset-2 mt-1"
          >
            <PhoneForwardedIcon className="size-3" /> {telefono}
          </Link>
        </div>
      );
    },
  },
  {
    accessorKey: "cantidad",
    header: "Cantidad",
    cell: ({ row }) => {
      const cantidad = row.getValue("cantidad") as number;
      const amigolola = row.original.amigo_lola as boolean;
      const adultos = row.original.cantidad_adultos as number;
      const niños = row.original.cantidad_ninos as number;

      if (amigolola) {
        return 1;
      }

      return (
        <div className="flex flex-col">
          <p className="text font-bold">Total: {cantidad}</p>
          <p className="text-sm">
            Adultos: <span className="font-bold">{adultos}</span>
          </p>
          {!!niños && (
            <p className="text-sm">
              Niños: <span className="font-bold">{niños}</span>
            </p>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "mesas",
    header: "Mesas",
    cell: ({ row }) => {
      const mesa_principal = row.original.mesa_principal as string;
      const mesa_secundaria = row.original.mesa_secundaria as string;

      return (
        <div className="flex flex-col">
          <p className="text-sm">
            Principal: <span className="font-bold">{mesa_principal}</span>
          </p>
          {!!mesa_secundaria && (
            <p className="text-sm">
              Secundaria: <span className="font-bold">{mesa_secundaria}</span>
            </p>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "condicion_alimentaria",
    header: "Menú",
    cell: ({ row }) => {
      const condicion = row.getValue("condicion_alimentaria") as string;

      return (
        <div className="flex flex-col">
          <div className=" ">
            {!!condicion ? (
              <span className="font-bold flex items-center gap-1 text-base">
                {getIcon(condicion)} {condicion}
              </span>
            ) : (
              <span className="font-light">-</span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "pago_confirmado",
    header: "Pago",
    cell: ({ row }) => {
      const pagoConfirmado = row.getValue("pago_confirmado") as boolean;

      return (
        <div className="flex ">
          <span className={pagoConfirmado ? "text-green-600" : "text-red-600"}>
            {pagoConfirmado ? <Check /> : <X />}
          </span>

          <span
            className={
              pagoConfirmado
                ? "text-green-600 font-medium"
                : "text-red-600 font-medium"
            }
          >
            {pagoConfirmado ? "Saldado" : "Pendiente "}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "monto",
    header: "Monto a pagar",
    cell: ({ row }) => {
      const adultos = row.original.cantidad_adultos as number;
      const ninos = row.original.cantidad_ninos as number;
      let total = 0;
      if (row.original.amigo_lola) {
        total = 45000;
      } else {
        total = adultos * 65000 + ninos * 45000;
      }

      return (
        <div className="flex ">
          <span className="text-white font-bold text-lg">
            {formatCurrency(total)}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "qrdata",
    header: "QR Data",
    cell: ({ row }) => (
      <div className="overflow-hidden rounded-sm border-2 border-white w-fit">
        <QR data={row.getValue("qrdata")} />
      </div>
    ),
  },
  {
    accessorKey: "actions",
    header: "Acciones",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <AssistantForm
            mode="edit"
            id={row.original.id}
            initialData={row.original}
            onSuccess={() => reloadData()}
          />
          <DeleteAssistant as={row.original} reloadData={() => reloadData()} />
        </div>
      );
    },
  },
];

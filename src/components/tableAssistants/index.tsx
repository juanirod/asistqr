"use client";

import React, { useState, useMemo } from "react";
import { columns } from "./columns";
import { DataTable } from "../datatable";
import { Attendee } from "@/app/attendee";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

const TableAssistants = ({
  data,
  reloadData,
}: {
  data: Attendee[];
  reloadData: () => void;
}) => {
  const [search, setSearch] = useState("");
  const [onlyFriends, setOnlyFriends] = useState(false);

  const filteredData = useMemo(() => {
    let result = data;

    if (onlyFriends) {
      result = result.filter((a) => a.amigo_lola === true);
    }

    if (search.trim() !== "") {
      const query = search.toLowerCase();

      result = result.filter((a) =>
        [
          a.nombre_familia,
          a.telefono,
          a.mesa_principal,
          a.mesa_secundaria,
          a.condicion_alimentaria,
        ]
          .filter(Boolean)
          .some((field) => field?.toLowerCase().includes(query)),
      );
    }

    return result;
  }, [data, search, onlyFriends]);

  return (
    <>
      <div className="flex mt-6  gap-4">
        <div className="flex flex-col gap-2">
          <Label>Búsqueda</Label>
          <Input
            placeholder="Busca invitados, telefonos, mesas"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-4">
          <Label>Amigos de Lola</Label>
          <Switch checked={onlyFriends} onCheckedChange={setOnlyFriends} />
        </div>
      </div>

      <DataTable columns={columns(reloadData)} data={filteredData} />
    </>
  );
};

export default TableAssistants;

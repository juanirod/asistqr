import { Trash } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Attendee } from "@/app/attendee";
import { toast } from "sonner";
import { useState } from "react";
import { Spinner } from "./ui/spinner";

export default function DeleteAssistant({
  as,
  reloadData,
}: {
  as: Attendee;
  reloadData: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const deleteAssistant = async () => {
    setLoading(true);
    try {
      await fetch(`/api/assistants/${as.id}`, { method: "DELETE" });
      reloadData();
      toast.success("Invitado eliminado");
    } catch {
      toast.error("Error al eliminar el invitado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={"destructive"}>
          <Trash />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Eliminar Invitado</AlertDialogTitle>
          <AlertDialogDescription>
            Estas seguro que deseas eliminar a {as.nombre_familia}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
          <AlertDialogAction disabled={loading} onClick={deleteAssistant}>
            {loading ? (
              <>
                <Spinner className="mr-2" /> Eliminando...
              </>
            ) : (
              "Eliminar"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

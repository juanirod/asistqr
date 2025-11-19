import { zodResolver } from "@hookform/resolvers/zod";
import { Check, PenBox, Plus, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";
import { Switch } from "../ui/switch";

const FormSchema = z.object({
  nombre_familia: z.string().min(1, "El nombre de la familia es obligatorio"),
  cantidad: z.number().min(1, "La cantidad de miembros debe ser al menos 1"),
  telefono: z.string().optional(),
  cantidad_adultos: z
    .number()
    .min(1, "La cantidad de adultos debe ser al menos 1"),
  cantidad_ninos: z.number().optional(),
  condicion_alimentaria: z.string().optional(),
  mesa_principal: z.string().optional(),
  mesa_secundaria: z.string().optional(),
  notas: z.string().optional(),
  pago_confirmado: z.boolean().optional(),
  qrdata: z.string().optional(),
  amigo_lola: z.boolean().optional(),
});

const AssistantForm = ({
  onSuccess,
  mode = "create",
  initialData,
  id,
}: {
  onSuccess: () => void;
  mode?: "create" | "edit";
  initialData?: Partial<z.infer<typeof FormSchema>>;
  id?: number | string;
}) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  function normalizeInitialData(data?: Partial<z.infer<typeof FormSchema>>) {
    if (!data) return undefined;

    return {
      nombre_familia: data.nombre_familia ?? "",
      cantidad: data.cantidad ?? 1,
      telefono: data.telefono ?? "",
      cantidad_adultos: data.cantidad_adultos ?? 1,
      cantidad_ninos: data.cantidad_ninos ?? 0,
      condicion_alimentaria: data.condicion_alimentaria ?? "",
      mesa_principal: data.mesa_principal ?? "",
      mesa_secundaria: data.mesa_secundaria ?? "",
      notas: data.notas ?? "",
      pago_confirmado: data.pago_confirmado ?? false,
      qrdata: data.qrdata ?? "",
      amigo_lola: data.amigo_lola ?? false,
    };
  }

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: normalizeInitialData(initialData) ?? {
      nombre_familia: "",
      cantidad: 1,
      telefono: "",
      cantidad_adultos: 1,
      cantidad_ninos: 0,
      condicion_alimentaria: "",
      mesa_principal: "",
      mesa_secundaria: "",
      notas: "",
      pago_confirmado: false,
      qrdata: "",
      amigo_lola: false,
    },
  });

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    setLoading(true);

    try {
      const url = mode === "edit" ? `/api/assistants/${id}` : `/api/assistants`;

      await fetch(url, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      toast.success(
        mode === "edit" ? "Invitado actualizado" : "Invitado guardado",
      );
    } catch {
      toast.error("Error al guardar el invitado");
    } finally {
      setLoading(false);
      form.reset();
      setOpen(false);
      onSuccess();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="">
          {mode === "edit" ? (
            <>
              <PenBox />
            </>
          ) : (
            <>
              <Plus /> Añadir invitado
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-full">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? "Editar asistente" : "Nuevo asistente"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Modifica los datos del asistente."
              : "Rellena el formulario para añadir un nuevo asistente."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full space-y-5"
          >
            <div className="flex items-center  w-full gap-5">
              <FormField
                disabled={loading}
                control={form.control}
                name="nombre_familia"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Nombre de la familia / asistente </FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Familia Pérez" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                disabled={loading}
                control={form.control}
                name="amigo_lola"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Amigo de Lola</FormLabel>
                    <FormControl>
                      <div className="flex gap-1 items-center">
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                        {field.value ? (
                          <div className="bg-green-600 rounded-full p-1">
                            <Check className=" text-white font-medium size-4" />
                          </div>
                        ) : (
                          <div className="bg-red-600 rounded-full p-1">
                            <X className=" size-4 text-white font-medium" />
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                disabled={loading}
                control={form.control}
                name="pago_confirmado"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Pago confirmado</FormLabel>
                    <FormControl>
                      <div className="flex gap-1 items-center">
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                        {field.value ? (
                          <div className="bg-green-600 rounded-full p-1">
                            <Check className=" text-white font-medium size-4" />
                          </div>
                        ) : (
                          <div className="bg-red-600 rounded-full p-1">
                            <X className=" size-4 text-white font-medium" />
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              disabled={loading}
              control={form.control}
              name="telefono"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Teléfono</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: 123-456-7890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center  w-full gap-5">
              <FormField
                disabled={loading}
                control={form.control}
                name="cantidad"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Cantidad de miembros</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        value={
                          form.watch("cantidad_adultos") > field.value
                            ? form.watch("cantidad_adultos")
                            : field.value
                        }
                        onChange={(e) => {
                          field.onChange(Number(e.target.value));
                        }}
                        placeholder="Ej: 2, 3, 4..."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {form.watch("amigo_lola") ? (
                <></>
              ) : (
                <>
                  <FormField
                    disabled={loading}
                    control={form.control}
                    name="cantidad_adultos"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel>Cantidad de adultos</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            value={field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                            placeholder="Ej: 2, 3, 4..."
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    disabled={loading}
                    control={form.control}
                    name="cantidad_ninos"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel>Cantidad de niños/adolescentes</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            value={field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                            placeholder="Ej: 2, 3, 4..."
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
            </div>
            <div className="flex items-center w-full gap-5 mb-6">
              <FormField
                disabled={loading}
                control={form.control}
                name="mesa_principal"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Mesa Principal</FormLabel>

                    <FormControl>
                      <Input
                        placeholder="Número o nombre de la mesa..."
                        {...field}
                      />
                    </FormControl>

                    <FormDescription>
                      {form.watch("amigo_lola")
                        ? "La mesa principal es la mesa donde se sentará Lola"
                        : "La mesa principal es la mesa destinada a adultos principalmente si aplica el caso."}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {form.watch("amigo_lola") ? (
                <></>
              ) : (
                <>
                  <FormField
                    disabled={loading || form.watch("cantidad") < 1}
                    control={form.control}
                    name="mesa_secundaria"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel>Mesa Secundaria</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Número o nombre de la mesa..."
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          La mesa secundaria es la mesa destinada a
                          niños/adolescentes si aplica el caso.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
            </div>

            <FormField
              disabled={loading}
              control={form.control}
              name="condicion_alimentaria"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Condición alimentaria</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Vegetariano: 2, Celíaco: 1..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              disabled={loading}
              control={form.control}
              name="qrdata"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>QR Data</FormLabel>
                  <FormControl>
                    <Input placeholder="Ingrese el código del QR" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              disabled={loading}
              control={form.control}
              name="notas"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notas</FormLabel>
                  <FormControl>
                    <Input placeholder="Alguna nota adicional..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Spinner />
              ) : mode === "edit" ? (
                "Guardar cambios"
              ) : (
                "Enviar"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AssistantForm;

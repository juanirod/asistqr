export type Attendee = {
  id: string;
  qrdata: string;
  nombre_familia: string;
  telefono?: string;
  cantidad: number;
  cantidad_adultos?: number;
  cantidad_ninos?: number;
  condicion_alimentaria?: string;
  mesa_principal?: string;
  mesa_secundaria?: string;
  notas?: string;
  rsvp?: boolean;
  pago_confirmado?: boolean;
  ingreso_registrado?: boolean;
  ingreso_ultimo_log?: string;
  created_at?: string;
  amigo_lola: boolean;
};

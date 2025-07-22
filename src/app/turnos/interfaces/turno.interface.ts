export interface Turno {
  id?: number;
  nombreCliente?: string;
  servicio?: string;
  fecha?: string; // formato ISO yyyy-MM-dd
  hora?: string; // formato HH:mm
  observaciones?: string;
}

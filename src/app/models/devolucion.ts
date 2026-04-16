export interface Equipo {
  cantidad: string;
  codigoNaf: string;
  descripcion: string;
  marca: string;
  modelo: string;
  serie: string;
  nroPedido: string;
  destino: string;
  tecnico: string;
}

export interface Devolucion {
  id?: string;
  tipo: 'solicitud' | 'devolucion';
  fecha: string;
  solicitadoPor: string;
  autorizadoPor: string;
  departamento: string;
  equipos: Equipo[];
  observaciones: string;
  creadoEn?: any;
  nroReferencia?: string;
}

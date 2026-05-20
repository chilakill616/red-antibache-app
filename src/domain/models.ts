export enum EstatusBache {
  EN_ESPERA = 'EN_ESPERA',
  EN_INSPECCION = 'EN_INSPECCION',
  PROGRAMADO = 'PROGRAMADO',
  FINALIZADO = 'FINALIZADO',
}

export interface ReporteBache {
  id: string;
  coordenadas: { lat: number; lng: number };
  direccion_legible: string;
  url_foto: string;
  marca_temporal: string;
  estatus: EstatusBache;
}

export interface CitizenReportDraft {
  coordenadas: { lat: number; lng: number };
  direccion_legible: string;
  url_foto?: string;
  marca_temporal?: string;
}

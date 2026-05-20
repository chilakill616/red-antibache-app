import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CitizenReportDraft,
  EstatusBache,
  ReporteBache,
} from '../../domain/models';

export const INITIAL_REPORTS: ReporteBache[] = [
  {
    id: 'uuid-1',
    coordenadas: { lat: 19.043, lng: -98.198 },
    direccion_legible: '2 Oriente 402, Centro, Puebla',
    url_foto: 'https://via.placeholder.com/150/AFAFAF/FFFFFF?text=Bache+1',
    marca_temporal: '2026-05-18T10:30:00Z',
    estatus: EstatusBache.EN_ESPERA,
  },
  {
    id: 'uuid-2',
    coordenadas: { lat: 19.04, lng: -98.201 },
    direccion_legible: 'Av. Juárez 1302, Centro, Puebla',
    url_foto: 'https://via.placeholder.com/150/2E6BFF/FFFFFF?text=Bache+2',
    marca_temporal: '2026-05-17T15:45:00Z',
    estatus: EstatusBache.EN_INSPECCION,
  },
  {
    id: 'uuid-3',
    coordenadas: { lat: 19.048, lng: -98.19 },
    direccion_legible: 'Blvd. 5 de Mayo, Zona Histórica',
    url_foto: 'https://via.placeholder.com/150/FF9F1C/FFFFFF?text=Bache+3',
    marca_temporal: '2026-05-15T09:15:00Z',
    estatus: EstatusBache.PROGRAMADO,
  },
];

type ReportDraftInput = CitizenReportDraft & { url_foto: string };

interface ReportStoreValue {
  reports: ReporteBache[];
  addReport: (draft: ReportDraftInput) => ReporteBache;
  updateReportStatus: (id: string, newStatus: EstatusBache) => void;
  getReportById: (id: string) => ReporteBache | undefined;
}

const ReportContext = createContext<ReportStoreValue | null>(null);

const generateReportId = (): string =>
  `report-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const ReportProvider = ({ children }: { children: ReactNode }) => {
  const [reports, setReports] = useState<ReporteBache[]>(INITIAL_REPORTS);

  const addReport = useCallback((draft: ReportDraftInput): ReporteBache => {
    const newReport: ReporteBache = {
      id: generateReportId(),
      coordenadas: draft.coordenadas,
      direccion_legible: draft.direccion_legible,
      url_foto: draft.url_foto,
      marca_temporal: draft.marca_temporal ?? new Date().toISOString(),
      estatus: EstatusBache.EN_ESPERA,
    };

    setReports((prev) => [newReport, ...prev]);
    return newReport;
  }, []);

  const updateReportStatus = useCallback((id: string, newStatus: EstatusBache) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id ? { ...report, estatus: newStatus } : report,
      ),
    );
  }, []);

  const getReportById = useCallback(
    (id: string) => reports.find((report) => report.id === id),
    [reports],
  );

  const value = useMemo(
    () => ({
      reports,
      addReport,
      updateReportStatus,
      getReportById,
    }),
    [reports, addReport, updateReportStatus, getReportById],
  );

  return React.createElement(ReportContext.Provider, { value }, children);
};

export const useReportStore = (): ReportStoreValue => {
  const context = useContext(ReportContext);
  if (!context) {
    throw new Error('useReportStore debe usarse dentro de ReportProvider');
  }
  return context;
};

export const useReportStats = () => {
  const { reports } = useReportStore();

  return useMemo(
    () => ({
      total: reports.length,
      espera: reports.filter((r) => r.estatus === EstatusBache.EN_ESPERA).length,
      inspeccionObra: reports.filter(
        (r) =>
          r.estatus === EstatusBache.EN_INSPECCION ||
          r.estatus === EstatusBache.PROGRAMADO,
      ).length,
      finalizados: reports.filter((r) => r.estatus === EstatusBache.FINALIZADO).length,
    }),
    [reports],
  );
};

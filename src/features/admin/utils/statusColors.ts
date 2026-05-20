// src/features/admin/utils/statusColors.ts
import { Theme } from '../../../core/theme';
import { EstatusBache } from '../../../domain/models';

export const getStatusColor = (estatus: EstatusBache): string => {
  switch (estatus) {
    case EstatusBache.EN_ESPERA: return Theme.colors.status.espera;
    case EstatusBache.EN_INSPECCION: return Theme.colors.status.inspeccion;
    case EstatusBache.PROGRAMADO: return Theme.colors.status.obra;
    case EstatusBache.FINALIZADO: return Theme.colors.status.finalizado;
    default: return Theme.colors.primary;
  }
};
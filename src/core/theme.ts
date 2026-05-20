export const Theme = {
  colors: {
    primary: '#5E1B26',
    background: '#FDFDFD',
    surface: '#F4F4F4',
    textMain: '#1A1A1A',
    textMuted: '#666666',
    status: {
      espera: '#AFAFAF',
      inspeccion: '#2E6BFF',
      obra: '#FF9F1C',
      finalizado: '#26A269',
    },
  },
  typography: {
    fontFamily: 'Inter-Regular',
    header: { fontSize: 24, fontWeight: '700' as const },
    body: { fontSize: 16, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '500' as const },
  },
};

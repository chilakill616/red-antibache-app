import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CitizenReportDraft } from '../domain/models';

export type RootStackParamList = {
  RoleSelection: undefined;
  CitizenFlow: undefined;
  AdminLogin: undefined;
  AdminFlow: undefined;
};

export type CitizenStackParamList = {
  Landing: undefined;
  WizardLocation: undefined;
  WizardCamera: { reportData: CitizenReportDraft };
  ReportSuccess: { reportData: CitizenReportDraft };
};

export type AdminStackParamList = {
  AdminDashboard: undefined;
  AdminHistory: undefined;
  AdminMap: undefined;
  ReportDetail: { reportId: string };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type CitizenStackScreenProps<T extends keyof CitizenStackParamList> =
  NativeStackScreenProps<CitizenStackParamList, T>;

export type AdminStackScreenProps<T extends keyof AdminStackParamList> =
  NativeStackScreenProps<AdminStackParamList, T>;

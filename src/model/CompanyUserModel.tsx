export enum AuthFlow {
  B2C = "B2C",
}

export enum AuthProvider {
  AWS = "AWS",
}

export enum Language {
  EN = "EN",
  FR = "FR",
}

export enum MetaData {
  CDRSACQUIRERID = "CDRSACQUIRERID",
  CDRSNODEID = "CDRSNODEID",
}

export interface ContactModel {
  id: number;
  contactType: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  phone: string;
}

export interface UserMetaDataModel {
  key: MetaData;
  value: string;
}

export interface CompanyUserModel {
  companyUserID?: string;
  companyId: string;
  authUserId: string;
  language?: Language;
  dateCreated: number;
  dateModified: number;
  contactInfo?: ContactModel;
  authProvider?: AuthProvider;
  authFlow?: AuthFlow;
  isActive: boolean;
  userGroupId: string;
  userMetaData?: UserMetaDataModel[];
}

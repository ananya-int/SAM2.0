interface CompanyAddressModel {
  address1: string;
  address2: string;
  address3?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}
interface ContactModel {
  id: number;
  contactType: ContactTypeModel;
  firstName: string;
  lastName: string;
  emailAddress: string;
  phone: string;
}

interface MetadataModel {
  key: string;
  value: string;
}

export interface CompanyModel {
  companyId: string;
  parentcompanyId: string;
  initialOrganization: string;
  companyName: string;
  fid: string;
  companyDescription: string;
  companyAddress: CompanyAddressModel[];
  contacts: ContactModel[];
  dateCreated: number;
  dateModified: number;
  active: boolean;
  metadata: MetadataModel[];
}

export enum ContactTypeModel {
  Billing = "Billing",
  Primary = "Primary",
  Secondary = "Secondary",
  SystemAdmin = "System Admin",
}

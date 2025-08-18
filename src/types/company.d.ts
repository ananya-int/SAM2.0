interface MetadataModel {
  key: string;
  value: string;
}

interface CompanyAddressModel {
  address1: string;
  address2?: string;
  address3?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

declare global {
  type ContactModel = {
    contactType?: string;
    firstName: string;
    lastName: string;
    title?: string;
    workPhone?: string;
    phone?: string;
    cellularPhone: string;
    faxNumber?: string;
    email: string;
    address: string;
    city: string;
    province: string;
    country: string;
    preferredLanguage: string;
  };

  type ContactTypeModel = "Billing" | "Primary" | "Secondary" | "System Admin";

  type Theme = "light" | "dark";

  type addCompanyResponse = {
    statusCode: number;
    message: string;
    companyData?: CompanyData;
  };

  type companyAddress = {
    address1: string;
    city: string;
    province: string;
    country: string;
    zip: string;
  }[];

  type companyContact = {
    contactType: string;
    firstName: string;
    lastName: string;
    emailAddress: string;
    phone: string;
    cellularPhone: string;
    email: string;
    address: string;
    city: string;
    country: string;
    province: string;
    preferredLanguage: string;
  }[];

  type companyMetadata = {
    key: string;
    value: string;
  }[];

  type companyPayload = {
    companyId?: string;
    companyName: string;
    fid?: string;
    companyDescription?: string;
    companyAddress: companyAddress;
    contacts?: companyContact;
    metaData?: companyMetadata;
    website?: string;
    numberOfEmployees: number;
    industry?: string;
    organizationType: string;
    totalNumberOfLocations?: number;
    unionized?: boolean;
    typesOfBuildings?: string;
    paymentMethod?: string;
    active?: boolean;
  };

  interface CompanyModel {
    companyId: string;
    initialOrganization: string | null;
    companyName: string;
    fid: string | null;
    companyDescription: string;
    companyAddress: Array<{
      address1: string;
      address2: string | null;
      address3: string | null;
      city: string;
      state: string | null;
      zip: string;
      country: string;
      province: string;
    }>;
    contacts: companyContact[]; // You can replace 'any' with a more specific type if needed
    dateCreated: number;
    dateModified: number;
    metadata: companyMetadata; // You can replace 'companyMetadata' with a more specific type if needed
    website: string | null;
    numberOfEmployees: number;
    industry: string;
    organizationType: string;
    totalNumberOfLocations: number;
    unionized: boolean;
    typesOfBuildings: string | null;
    paymentMethod: string | null;
    active: boolean;
  }

  interface FormSection {
    isVisible: boolean;
    isEditing: boolean;
    data: { [key: string]: string };
  }

  interface ContactFormSection {
    isVisible: boolean;
    isEditing: boolean;
    data: { [key: string]: { [key: string]: string } };
  }

  // Define the structure of formState using the FormSection type
  interface FormStateContacts {
    contacts: ContactFormSection;
  }

  interface FormState {
    billing: FormSection;
    parentCompany: FormSection;
    payment: FormSection;
    workplaceInformationParent: FormSection;
    subsidiaryCompany: FormSection;
    workplaceInformationSubsidiary: FormSection;
    insuranceCoverage: FormSection;
  }

  interface FormStateGeneral {
    contacts: ContactFormSection;
    billing: FormSection;
    parentCompany: FormSection;
    payment: FormSection;
    workplaceInformationParent: FormSection;
    subsidiaryCompany: FormSection;
    workplaceInformationSubsidiary: FormSection;
    insuranceCoverage: FormSection;
  }

  interface FormValues {
    exposureToNoise: boolean | null;
    exposureToAirContaminants: boolean | null;
    exposureToHeavyWork: boolean | null;
    exposureToShiftWork: boolean | null;
    exposureToJobRotation: boolean | null;
    exposureToHarshEnv: boolean | null;
    exposureToOther: boolean | null;
    exposureToExtremeTemp: boolean | null;
    doHaveJobDescription: boolean | null;
    doHavePhysicalDemand: boolean | null;
    additionalComments: string;
  }

  interface WorkplaceFormValues {
    internalOccupational: boolean | null;
    externalOccupational: boolean | null;
    externalOccupationalProvider: string;
    STDCoverage: boolean | null;
    NameSTDInsurer: string;
    NameLTDInsurer: string;
    WorkerCompensationCoverage: boolean | null;
    EFAP: boolean | null;
    NameEFAP: string;
    otherHelpfulInformation: string;
  }

  interface getAllCompanyListResponse {
    statusCode: number;
    message: string;
    companyData: CompanyModel[];
  }
}

export {};

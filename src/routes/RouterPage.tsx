import { RouterType } from ".";
import Company from "../features/Company";
import CompanyBilling from "../features/CompanyBilling";
import CompanyContacts from "../features/CompanyContacts";
import CompanyExit from "../features/CompanyExit";
import CompanyOverview from "../features/CompanyOverview";
import CompanySetup from "../features/CompanySetup";
import CompanyWorkplace from "../features/CompanyWorkplace";
import CompanyWorkplaceSecond from "../features/CompanyWorkplace/CompanyWorkplaceSecond";
import Dashboard from "../features/Dashboard";
import Home from "../features/Home";
import Signup from "../features/Auth/Signup";
import Login from "../features/Auth/Login";
import ForgotPassword from "../features/Auth/ForgotPassword";
import PasswordResetRequested from "../features/Auth/passwordResetRequested";
import TwoFactorAuthentication from "../features/Auth/twoFactorAuthentication";
import ChangePassword from "../features/Auth/ChangePassword";
import ClientLists from "../features/Clients/clientLists";

const RouterPage: RouterType[] = [
  {
    id: "home",
    path: "/home",
    element: Home,
    isIndex: true,
  },
  {
    id: "dashboard",
    path: "/dashboard",
    element: Dashboard,
  },
  {
    id: "company",
    path: "/company",
    element: Company,
  },
  {
    id: "clients",
    path: "/clients",
    element: ClientLists,
  },
  {
    id: "company-setup",
    path: "/company-setup",
    element: CompanySetup,
  },
  {
    id: "company-contacts",
    path: "/company-contacts/:id",
    element: CompanyContacts,
  },
  {
    id: "company-contacts",
    path: "/company-contacts",
    element: CompanyContacts,
  },
  {
    id: "company-overview",
    path: "/company-overview",
    element: CompanyOverview,
  },
  {
    id: "company-overview",
    path: "/company-overview/:id",
    element: CompanyOverview,
  },
  {
    id: "company-billing",
    path: "/company-billing",
    element: CompanyBilling,
  },
  {
    id: "company-billing",
    path: "/company-billing/:id",
    element: CompanyBilling,
  },
  {
    id: "company-workplace",
    path: "/company-workplace",
    element: CompanyWorkplace,
  },
  {
    id: "company-workplace",
    path: "/company-workplace/:id",
    element: CompanyWorkplace,
  },
  {
    id: "company-workplace-v2",
    path: "/company-workplace-v2",
    element: CompanyWorkplaceSecond,
  },
  {
    id: "company-workplace-v2",
    path: "/company-workplace-v2/:id",
    element: CompanyWorkplaceSecond,
  },
  {
    id: "company-end",
    path: "/company-end",
    element: CompanyExit,
  },
  {
    id: "signup",
    path: "/signup",
    element: Signup,
    layoutType: "minimal",
  },
  {
    id: "login",
    path: "/login",
    element: Login,
    layoutType: "minimal",
  },
  {
    id: "forgot-password",
    path: "/forgot-password",
    element: ForgotPassword,
    layoutType: "minimal",
  },
  {
    id: "password-reset-requested",
    path: "/password-reset-requested",
    element: PasswordResetRequested,
    layoutType: "minimal",
  },
  {
    id: "two-factor-authentication",
    path: "/two-factor-authentication",
    element: TwoFactorAuthentication,
    layoutType: "minimal",
  },
  {
    id: "change-password",
    path: "/change-password",
    element: ChangePassword,
    layoutType: "minimal",
  },
];

export default RouterPage;

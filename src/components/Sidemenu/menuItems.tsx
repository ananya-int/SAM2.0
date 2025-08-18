import Account from "../../assets/Account.svg";
import Case from "../../assets/Case.svg";
import Company from "../../assets/Company.svg";
import Dashboard from "../../assets/Dashboard.svg";
import Home from "../../assets/Home.svg";
import Profile from "../../assets/Profile.svg";
import Report from "../../assets/Report.svg";
import Settings from "../../assets/Settings.svg";
import Signout from "../../assets/Signout.svg";
import user from "../../assets/user.svg";

const menuItems = [
  { label: "Home", icon: Home, path: "/home" },
  { label: "Dashboard", icon: Dashboard, path: "/dashboard" },
  { label: "Case Management", icon: Case, path: "/case" },
  { label: "Metrics", icon: Report, path: "/metrics" },
  { label: "User Management", icon: user, path: "/user-management" },
  { label: "Clients", icon: Profile, path: "/clients" },
  { label: "Company", icon: Company, path: "/company-setup" },
  { label: "Account", icon: Account, path: "/account" },
  { label: "Settings", icon: Settings, path: "/settings" },
  { label: "Sign Out", icon: Signout, path: "/signout" },
];

export default menuItems;

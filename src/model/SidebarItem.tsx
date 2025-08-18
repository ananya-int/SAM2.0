export interface SidebarItem {
  title: string;
  path: string;
  icon: React.ReactNode;
  iconOpened?: boolean;
  iconClosed?: boolean;
  subnav?: SidebarItem[];
}

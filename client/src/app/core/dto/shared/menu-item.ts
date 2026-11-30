export interface MenuItem {
  icon: string;
  label: string;
  route?: string;
  active: () => boolean;
  subItems?: MenuItem[];
}

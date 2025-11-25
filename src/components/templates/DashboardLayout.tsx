import { Sidebar } from "../organisms/Sidebar";
import { HeaderPanel } from "../organisms/HeaderPanel";
import { CardPanel } from "../organisms/CardPanel";

interface DashboardLayoutProps {
  logo?: React.ReactNode;
  sidebarTitle: string;
  menuItems: Array<{
    icon: React.ReactNode;
    label: string;
    href: string;
  }>;
  headerTitle: string;
  headerSubtitle: string;
  cards: Array<{
    title: string;
    value: string;
  }>;
}

export function DashboardLayout({
  logo,
  sidebarTitle,
  menuItems,
  headerTitle,
  headerSubtitle,
  cards,
}: DashboardLayoutProps) {
  return (
    <div className="container-principal">
      <Sidebar logo={logo} title={sidebarTitle} menuItems={menuItems} />
      <HeaderPanel title={headerTitle} subtitle={headerSubtitle} />
      <CardPanel cards={cards} />
    </div>
  );
}

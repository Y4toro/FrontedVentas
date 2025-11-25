import { NavLink } from "../molecules/NavLink";
import { Heading } from "../atomics/Heading";

interface SidebarProps {
  logo?: React.ReactNode;
  title: string;
  menuItems: Array<{
    icon: React.ReactNode;
    label: string;
    href: string;
  }>;
}

export function Sidebar({ logo, title, menuItems }: SidebarProps) {
  return (
    <aside className="aside-menu">
      <header className="aside-menu-head">
        <Heading level={2}>
          {logo}
          {title}
        </Heading>
      </header>
      <nav className="aside-option">
        <ul className="aside-options-menu">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              icon={item.icon}
              label={item.label}
              href={item.href}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
}

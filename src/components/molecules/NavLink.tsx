import { Link } from "../atomics/Link";

interface NavLinkProps {
  icon?: React.ReactNode;
  label: string;
  href: string;
}

export function NavLink({ icon, label, href }: NavLinkProps) {
  return (
    <li>
      <Link href={href} className="nav-link">
        {icon}
        {label}
      </Link>
    </li>
  );
}

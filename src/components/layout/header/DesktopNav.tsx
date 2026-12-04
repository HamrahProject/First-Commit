import type { ReactNode } from "react";
import { navigationLinks } from "./navigationLinks";

type DesktopNavProps = {
  active: string;
  children: ReactNode;
};

export default function DesktopNav({ active, children }: DesktopNavProps) {
  return (
    <>
      <nav id="primary-nav" className="header-nav" aria-label="Primary">
        <ul>
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
              >
                <span className="nav-label">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-actions">{children}</div>
    </>
  );
}

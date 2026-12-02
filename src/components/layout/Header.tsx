import { useEffect, useState } from "react";
import "../../styles/layout/header.css";
import { Logo } from "../../assets/icons/shared/Logo";
import { MoonIcon } from "../../assets/icons/header/MoonIcon";
import { SunIcon } from "../../assets/icons/header/SunIcon";
import { MenuIcon, CloseIcon } from "../../assets/icons/header/NavIcon";
import { useThemeStore } from "../../hooks/useThemeStore";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const MOBILE_QUERY = "(max-width: 768px)";

const navigationLinks = [
  { label: "Root", href: "#root", path: "./" },
  { label: "Contributors", href: "#contributors", path: "./team" },
  { label: "Projects", href: "#projects", path: "./projects" },
  { label: "DevLog", href: "#devlog", path: "./readme" },
];

export default function Header() {
  const isDark = useThemeStore((s) => s.theme === "dark");
  const toggle = useThemeStore((s) => s.toggle);

  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [menuOpen, setMenuOpen] = useState(false);
  // Desktop never shows the dropdown, so a stale "open" state is ignored there.
  const showNav = !isMobile || menuOpen;
  const [active, setActive] = useState(() => window.location.hash || "#root");

  useEffect(() => {
    const onHashChange = () => setActive(window.location.hash || "#root");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const ThemeIcon = isDark ? SunIcon : MoonIcon;

  return (
    <header className={`site-header${isMobile ? " is-mobile" : ""}`}>
      <a href="#root" className="header-logo" aria-label="First Commit home">
        <Logo className="logo" />
      </a>

      {showNav && (
        <nav
          id="primary-nav"
          className={`header-nav${isMobile ? " header-nav--panel" : ""}`}
          aria-label="Primary"
        >
          {isMobile && (
            <div className="nav-terminal" aria-hidden="true">
              <span>&gt;_ ~/navigation</span>
              <span className="nav-branch">
                <span className="nav-dot" />
                main
              </span>
            </div>
          )}

          <ul>
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-label">
                    {isMobile && <span className="nav-dot" />}
                    {link.label}
                  </span>
                  {isMobile && (
                    <span className="nav-path" aria-hidden="true">{link.path}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="header-actions">
        <button
          className="theme-toggle"
          type="button"
          onClick={toggle}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          <ThemeIcon className="toggle-icon" />
        </button>

        {isMobile && (
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        )}
      </div>
    </header>
  );
}
import { Link } from "@tanstack/react-router";
import emailIcon from "../../assets/icons/email-white.svg";
import githubIcon from "../../assets/icons/github.svg";
import { useThemeStore } from "../../hooks/useThemeStore";
import "../../styles/layout/footer.css";

export default function Footer() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <footer className="site-footer" data-theme={theme}>
      <div className="site-footer__links" aria-label="Contact and social links">
        <Link
          className="site-footer__item site-footer__email"
          to="/"
          onClick={(event) => event.preventDefault()}
        >
          <img className="site-footer__icon" src={emailIcon} alt="" />
          <span>email</span>
        </Link>

        <span className="site-footer__separator" aria-hidden="true">
          ·
        </span>

        <a
          className="site-footer__item site-footer__github"
          href="https://github.com/TheCliqueTeam/First-Commit"
          target="_blank"
          rel="noreferrer"
        >
          <img className="site-footer__icon" src={githubIcon} alt="" />
          <span>github</span>
        </a>
      </div>

      <p className="site-footer__copyright">
        <span aria-hidden="true">©</span> The Clique 2026
      </p>
    </footer>
  );
}

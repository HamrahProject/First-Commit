import { useThemeStore } from "../../hooks/useThemeStore";
import "../../styles/layout/footer.css";

const emailIcon = new URL("../../assets/icons/email.svg", import.meta.url).href;
const githubIcon = new URL("../../assets/icons/github.svg", import.meta.url).href;

export default function Footer() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <footer className="site-footer" data-theme={theme}>
      <div className="site-footer__links" aria-label="Contact and social links">
        <a className="site-footer__item site-footer__email" href="#">
          <img className="site-footer__icon" src={emailIcon} alt="" />
          <span>email</span>
        </a>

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
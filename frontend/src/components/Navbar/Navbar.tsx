import styles from "./Navbar.module.css";
import logo from "../../assets/Images/icons/logo.svg";
import mexicanFlag from "../../assets/Images/icons/mexican-flag.svg";
import usFlag from "../../assets/Images/icons/us-flag.svg";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

type Props = {
  handleLanguage: () => void;
  activeSection: string;
};

function Navbar({ handleLanguage, activeSection }: Props) {
  const { texts, language } = useContext(LanguageContext);

  return (
    <nav className={styles.navbar}>
      <a href="#home" className={styles.logoLink}>
        <img src={logo} alt="Logo" className={styles.navbarLogo} />
      </a>

      <div className={styles.navbarClickeables}>
        <ul className={styles.navbarList}>
          <li>
            <a
              href="#home"
              className={
                activeSection === "home"
                  ? styles.navbarLinkActive
                  : styles.navbarLink
              }
            >
              {texts.header.navbar.home}
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={
                activeSection === "about"
                  ? styles.navbarLinkActive
                  : styles.navbarLink
              }
            >
              {texts.header.navbar.about}
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={
                activeSection === "projects"
                  ? styles.navbarLinkActive
                  : styles.navbarLink
              }
            >
              {texts.header.navbar.projects}
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={
                activeSection === "contact"
                  ? styles.navbarLinkActive
                  : styles.navbarLink
              }
            >
              {texts.header.navbar.contact}
            </a>
          </li>
        </ul>
        <button className={styles.languageButton} onClick={handleLanguage}>
          <img
            className={styles.languageImage}
            src={language === "es" ? usFlag : mexicanFlag}
            alt={
              language === "es"
                ? "Flag of the United States"
                : "Bandera de México"
            }
          />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

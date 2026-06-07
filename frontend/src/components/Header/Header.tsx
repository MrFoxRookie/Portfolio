import styles from "./Header.module.css";
import logo from "../../assets/Images/icons/logo.svg";
import mexicanFlag from "../../assets/Images/icons/mexican-flag.svg";
import usFlag from "../../assets/Images/icons/us-flag.svg";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

type Props = {
  handleLanguage: () => void;
  language: string;
};

function Header({ handleLanguage }: Props) {
  const { texts, language } = useContext(LanguageContext);

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <a href="#home" className={styles.logoLink}>
          <img src={logo} alt="Logo" className={styles.headerImage} />
        </a>

        <nav className={styles.headerNav}>
          <ul className={styles.headerList}>
            <li>
              <a href="#home" className={styles.headerLink}>
                {texts.header.navbar.home}
              </a>
            </li>

            <li>
              <a href="#about" className={styles.headerLink}>
                {texts.header.navbar.about}
              </a>
            </li>

            <li>
              <a href="#contact" className={styles.headerLink}>
                {texts.header.navbar.contact}
              </a>
            </li>

            <li>
              <a href="#projects" className={styles.headerLink}>
                {texts.header.navbar.projects}
              </a>
            </li>
          </ul>
        </nav>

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
    </header>
  );
}

export default Header;

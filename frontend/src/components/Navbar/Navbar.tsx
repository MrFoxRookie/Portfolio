import styles from "./Navbar.module.css";
import logo from "../../assets/Images/icons/logo.svg";
import mexicanFlag from "../../assets/Images/icons/mexican-flag.svg";
import usFlag from "../../assets/Images/icons/us-flag.svg";
import menuButton from "../../assets/Images/icons/hamburguer-menu.svg";
import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";

type Props = {
  handleLanguage: () => void;
  activeSection: string;
};

function Navbar({ handleLanguage, activeSection }: Props) {
  const { texts, language } = useContext(LanguageContext);

  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className={styles.navbar}>
      {/* <a href="#home" className={styles.logoLink}>
        <img src={logo} alt="Logo" className={styles.navbarLogo} />
      </a> */}

      <ul className={styles.navbarList}>
        <li className={styles.navbarItem}>
          <a
            href="#home"
            className={`${styles.navbarLink} ${
              activeSection === "home" ? styles.navbarLinkActive : ""
            }`}
          >
            {texts.navbar.home}
          </a>
        </li>
        <li className={styles.navbarItem}>
          <a
            href="#about"
            className={
              activeSection === "about"
                ? styles.navbarLinkActive
                : styles.navbarLink
            }
          >
            {texts.navbar.about}
          </a>
        </li>
        <li className={styles.navbarItem}>
          <a
            href="#projects"
            className={
              activeSection === "projects"
                ? styles.navbarLinkActive
                : styles.navbarLink
            }
          >
            {texts.navbar.projects}
          </a>
        </li>
        <li className={styles.navbarItem}>
          <a
            href="#contact"
            className={
              activeSection === "contact"
                ? styles.navbarLinkActive
                : styles.navbarLink
            }
          >
            {texts.navbar.contact}
          </a>{" "}
        </li>
      </ul>
      <button
        className={styles.navbarLanguageButton}
        onClick={() => {
          handleLanguage();
          setIsOpen(false);
        }}
      >
        <img
          className={styles.navbarFlag}
          src={language === "es" ? usFlag : mexicanFlag}
          alt={
            language === "es"
              ? "Flag of the United States"
              : "Bandera de México"
          }
        />
      </button>
      <button
        className={styles.navbarMenuButton}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <img
          className={styles.navbarMenuIcon}
          src={menuButton}
          alt={language === "es" ? "Abrir menú" : "Open menu"}
        />
      </button>

      <div
        className={`${styles.mobileMenu} ${
          isOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <a
          href="#home"
          className={styles.mobileMenuLink}
          onClick={() => setIsOpen(false)}
        >
          {texts.navbar.home}
        </a>

        <a
          href="#about"
          className={styles.mobileMenuLink}
          onClick={() => setIsOpen(false)}
        >
          {texts.navbar.about}
        </a>

        <a
          href="#projects"
          className={styles.mobileMenuLink}
          onClick={() => setIsOpen(false)}
        >
          {texts.navbar.projects}
        </a>

        <a
          href="#contact"
          className={styles.mobileMenuLink}
          onClick={() => setIsOpen(false)}
        >
          {texts.navbar.contact}
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

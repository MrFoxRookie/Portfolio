import styles from "./Contact.module.css";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";

import githubIcon from "../../assets/Images/icons/github.svg";
import linkedinIcon from "../../assets/Images/icons/linkedin.svg";
import phoneIcon from "../../assets/Images/icons/phone.svg";
import emailIcon from "../../assets/Images/icons/email.svg";

function Contact() {
  const { texts } = useContext(LanguageContext);

  return (
    <div className={styles.contact}>
      <h2 className={styles.contactTitle}>{texts.contact.title}</h2>

      <p className={styles.contactText}>{texts.contact.firstParagraph}</p>

      {/* <p className={styles.contactText}>{texts.contact.secondParagraph}</p> */}

      <div className={styles.contactIconsContainer}>
        <a
          href="https://github.com/MrFoxRookie"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className={styles.contactItem}
        >
          <img src={githubIcon} alt="GitHub" className={styles.contactIcon} />
          <span className={styles.contactIconText}>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/zahid-tejeda-amaro/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className={styles.contactItem}
        >
          <img
            src={linkedinIcon}
            alt="LinkedIn"
            className={styles.contactIcon}
          />
          <span className={styles.contactIconText}>LinkedIn</span>
        </a>

        <a
          href="mailto:zahidtejedaamaro.dev@gmail.com"
          aria-label="Email"
          className={styles.contactItem}
        >
          <img src={emailIcon} alt="Email" className={styles.contactIcon} />
          <span className={styles.contactIconText}>Email</span>
        </a>

        <a
          href="tel:+529994994048"
          aria-label="Phone number"
          className={styles.contactItem}
        >
          <img src={phoneIcon} alt="Phone" className={styles.contactIcon} />
          <span className={styles.contactIconText}>Phone</span>
        </a>
      </div>

      {/* <div className={styles.contactInfo}>
        <p>📍 Mérida, Yucatán, México</p>
        <p>🌎{texts.contact.opportunitiesText}</p>
      </div> */}
    </div>
  );
}

export default Contact;

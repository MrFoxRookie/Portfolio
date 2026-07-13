import styles from "./Contact.module.css";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import githubIcon from "../../assets/Images/icons/github.svg";
import linkedinIcon from "../../assets/Images/icons/linkedin.svg";
import cvIcon from "../../assets/Images/icons/curriculum.svg";
import locationIcon from "../../assets/Images/icons/location.svg";
import phoneIcon from "../../assets/Images/icons/phone.svg";
import closeButton from "../../assets/Images/icons/close.svg";

// import githubIcon from "../../assets/Images/icons/github.svg";
// import linkedinIcon from "../../assets/Images/icons/linkedin.svg";
// import emailIcon from "../../assets/Images/icons/email.svg";

function Contact() {
  const { texts, language } = useContext(LanguageContext);

  const curriculum =
    language === "es" ? "/curriculum-es.pdf" : "/curriculum-en.pdf";

  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [popupText, setPopupText] = useState<string>("");
  const form = useRef(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPopupText("Loading...");
    setIsPopupOpen(true);

    if (form.current === null) return;

    emailjs
      .sendForm("swoa?2s?_wqSsa2po29s?", "template_eqke9gc", form.current, {
        publicKey: "F2LtC9UADlokwTS8t",
      })
      .then(
        () => {
          language === "es"
            ? setPopupText("El correo ha sido enviado.")
            : setPopupText("The email has been sent.");
        },
        () => {
          language === "es"
            ? setPopupText("Error al enviar el email.")
            : setPopupText("There was an error sending the email.");
        },
      );
  };

  return (
    <div className={styles.contact}>
      <h2 className={styles.contactTitle}>{texts.contact.title}</h2>

      <p className={styles.contactText}>{texts.contact.firstParagraph}</p>
      <div className={styles.contactMainContainer}>
        <form ref={form} onSubmit={sendEmail} className={styles.contactForm}>
          <input
            type="text"
            name="name"
            placeholder={language === "es" ? "Nombre" : "Name"}
            className={styles.contactInput}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className={styles.contactInput}
          />

          <textarea
            name="message"
            placeholder={language === "es" ? "Mensaje" : "Message"}
            className={`${styles.contactInput} ${styles.contactTextarea}`}
          />

          <button type="submit" className={styles.contactButton}>
            {language === "es" ? "Enviar mensaje" : "Send message"}
          </button>
        </form>{" "}
        <div className={styles.contactIconsContainer}>
          <div className={styles.contactIconsFirstContainer}>
            <div className={styles.contactIconContainer}>
              <img
                className={styles.contactIcon}
                src={locationIcon}
                alt="Icono de locación"
              />
              <p className={styles.contactIconText}>
                {texts.contact.locationText}
              </p>
            </div>
            <a className={styles.contactIconContainer} href="tel:+529991234567">
              <img
                src={phoneIcon}
                alt="Phone icon"
                className={styles.contactIcon}
              />
              <p className={styles.contactIconText}>+52 999 123 4567</p>
            </a>{" "}
          </div>
          <div className={styles.contactLine}></div>
          <div className={styles.contactSocialIcons}>
            <a
              href="https://www.linkedin.com/in/zahid-tejeda-amaro/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={styles.contactSocialContainer}
            >
              <img
                className={styles.contactIcon}
                src={linkedinIcon}
                alt="Icono de Linkedin"
              />
            </a>{" "}
            <a
              href="https://github.com/zahidtejedaamaro"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={styles.contactSocialContainer}
            >
              <img
                className={styles.contactIcon}
                src={githubIcon}
                alt="Icono de Github"
              />
            </a>
            <a
              href={curriculum}
              download
              className={styles.contactSocialContainer}
            >
              {" "}
              <img
                className={styles.contactIcon}
                src={cvIcon}
                alt="Icono de documento"
              />{" "}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`${styles.contactOverlay} ${
          isPopupOpen ? styles.contactOverlayActive : ""
        }`}
      >
        <div
          className={`${styles.contactPopup} ${
            isPopupOpen ? styles.contactPopupActive : ""
          }`}
        >
          <h2 className={styles.contactPopupText}>{popupText}</h2>

          <button
            className={styles.contactPopupButton}
            onClick={() => setIsPopupOpen(false)}
          >
            <img src={closeButton} alt="Icono de cerrar." />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contact;

import styles from "../About/About.module.css";
// import personalImage from "../../assets/Images/about/personal-image.jpeg";
// import curriculumIcon from "../../assets/Images/icons/curriculum.svg";
import userIcon from "../../assets/Images/icons/user.svg";
import cssIcon from "../../assets/Images/tech-stack/css.svg";
import expressIcon from "../../assets/Images/tech-stack/express.svg";
import figmaIcon from "../../assets/Images/tech-stack/figma.svg";
import gitIcon from "../../assets/Images/tech-stack/git.svg";
import htmlIcon from "../../assets/Images/tech-stack/html.svg";
import javascriptIcon from "../../assets/Images/tech-stack/javascript.svg";
import mongodbIcon from "../../assets/Images/tech-stack/mongodb.svg";
import nodejsIcon from "../../assets/Images/tech-stack/nodejs.svg";
import reactIcon from "../../assets/Images/tech-stack/react.svg";
import viteIcon from "../../assets/Images/tech-stack/vite.svg";
import mysqlIcon from "../../assets/Images/tech-stack/mysql.svg";

import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";

function About() {
  const { texts } = useContext(LanguageContext);

  // const curriculum =
  //   language === "es" ? "/curriculum-es.pdf" : "/curriculum-en.pdf";

  return (
    <div className={styles.about}>
      <h1 className={styles.aboutTitle}>{texts.about.title}</h1>
      <div className={styles.aboutMainContainer}>
        <div className={styles.aboutTextContainer}>
          <img
            src={userIcon}
            alt="Icono de persona"
            className={styles.aboutUserIcon}
          />
          <p className={styles.aboutText}>{texts.about.firstParagraph}</p>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={htmlIcon}
              alt="Icono de HTML"
            />
            <p className={styles.aboutGridText}>HTML</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={cssIcon}
              alt="Icono de CSS"
            />
            <p className={styles.aboutGridText}>CSS</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={javascriptIcon}
              alt="Icono de JavaScript"
            />
            <p className={styles.aboutGridText}>JavaScript</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={reactIcon}
              alt="Icono de React"
            />
            <p className={styles.aboutGridText}>React</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={viteIcon}
              alt="Icono de Vite"
            />
            <p className={styles.aboutGridText}>Vite</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={nodejsIcon}
              alt="Icono de Node.js"
            />
            <p className={styles.aboutGridText}>Node.js</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={expressIcon}
              alt="Icono de Express"
            />
            <p className={styles.aboutGridText}>Express</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={mongodbIcon}
              alt="Icono de MongoDB"
            />
            <p className={styles.aboutGridText}>MongoDB</p>
          </div>

          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={gitIcon}
              alt="Icono de Git"
            />
            <p className={styles.aboutGridText}>Git</p>
          </div>
          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={figmaIcon}
              alt="Icono de Figma"
            />
            <p className={styles.aboutGridText}>Figma</p>
          </div>
          <div className={styles.aboutGridContainer}>
            <img
              className={styles.aboutGridImage}
              src={mysqlIcon}
              alt="Icono de MySQL"
            />
            <p className={styles.aboutGridText}>MySQL</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

//Original
// <div className={styles.about}>
//     <h1 className={styles.aboutTitle}>{texts.about.title}</h1>
//     <div className={styles.aboutMainContainer}>
//       <div className={styles.aboutTextContainer}>
//         <p className={styles.aboutText}>{texts.about.firstParagraph}</p>
//         {/* <p>{texts.about.secondParagraph}</p> */}
//       </div>
//       <div className={styles.aboutPhotoContainer}>
//         <img
//           src={personalImage}
//           alt="Imagen del autor"
//           className={styles.aboutPhoto}
//         />
//       </div>
//     </div>
//     <a href={curriculum} download>
//       <img src={curriculumIcon} alt="Icono de documento" />
//     </a>
//   </div>

import styles from "../Home/Home.module.css";
import { Link } from "react-router-dom";
import profileIcon from "../../assets/Images/icons/profile.svg";
import websiteIcon from "../../assets/Images/icons/website.svg";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";

function Home() {
  const { texts } = useContext(LanguageContext);

  return (
    <div className={styles.home}>
      <div className={styles.homeContainer}>
        <p className={styles.homeProfession}>{texts.home.profession}</p>
        <h1 className={styles.homeTitle}>{texts.home.title} </h1>
        <p className={styles.homeSubtitle}>{texts.home.firstSubtitle}</p>
        <p className={styles.homeSubtitle}>{texts.home.secondSubtitle}</p>
        <div className={styles.homeContactsContainer}>
          <Link to="/services" className={styles.homeLink}>
            <div className={styles.homeContactContainer}>
              <p className={styles.homeContactText}>
                {texts.home.firstContactText}
              </p>
              <img
                className={styles.homeContactIcon}
                src={websiteIcon}
                alt=""
              />
            </div>
          </Link>
          <Link to="contact" className={styles.homeLink}>
            <div className={styles.homeContactContainer}>
              <p className={styles.homeContactText}>
                {texts.home.secondContactText}
              </p>
              <img
                className={styles.homeContactIcon}
                src={profileIcon}
                alt=""
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;

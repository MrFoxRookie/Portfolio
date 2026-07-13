import styles from "./App.module.css";

import { useState, useEffect } from "react";
import { LanguageContext } from "../context/LanguageContext";

import Header from "../Header/Header";
import Navbar from "../Navbar/Navbar";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";

import ProjectDetail from "../ProjectDetail/ProjectDetail";

import { es } from "../../locales/es";
import { en } from "../../locales//en";

import { Route, Routes, useLocation } from "react-router-dom";

function App() {
  const [language, setLanguage] = useState<"es" | "en">("es");

  const [activeSection, setActiveSection] = useState("");

  const location = useLocation();

  useEffect(() => {
    document.title =
      language === "es"
        ? "Zahid Tejeda Amaro | Portafolio"
        : "Zahid Tejeda Amaro | Portfolio";
  }, [language]);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  const texts = language === "es" ? es : en;

  function handleLanguage() {
    setLanguage(language === "es" ? "en" : "es");
  }

  return (
    <LanguageContext.Provider
      value={{
        texts,
        language,
      }}
    >
      <section className={styles.appBackground}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section id="home">
                  <Header />
                </section>
                <Navbar
                  handleLanguage={handleLanguage}
                  activeSection={activeSection}
                />
                <Main />
              </>
            }
          />

          <Route
            path="/:projectId"
            element={
              <section id="projects">
                <Navbar
                  handleLanguage={handleLanguage}
                  activeSection={activeSection}
                />
                <ProjectDetail />
              </section>
            }
          />
        </Routes>
      </section>
      <Footer />
    </LanguageContext.Provider>
  );
}

export default App;

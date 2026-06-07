// import styles from "./App.module.css"

import { useState } from "react";
import { LanguageContext } from "../context/LanguageContext";

import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";

import ProjectDetail from "../ProjectDetail/ProjectDetail";

import { es } from "../../locales/es";
import { en } from "../../locales//en";

import { Route, Routes } from "react-router-dom";

function App() {
  const [language, setLanguage] = useState<"es" | "en">("es");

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
      <Header handleLanguage={handleLanguage} language={language} />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/projects/:projectId" element={<ProjectDetail />} />
      </Routes>
      <Footer />
    </LanguageContext.Provider>
  );
}

export default App;

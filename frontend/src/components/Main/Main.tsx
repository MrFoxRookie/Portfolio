import styles from "./Main.module.css";
import Home from "../Home/Home";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Projects from "../Projects/Projects";

function Main() {
  return (
    <main className={styles.main}>
      {/* <section id="homes">
        <Home />
      </section> */}

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}

export default Main;

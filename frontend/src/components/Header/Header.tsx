import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";
import backgroundImage from "../../assets/Images/background/header.png";
import { es } from "../../locales/es";
import { en } from "../../locales/en";

type Point = {
  x: number;
  y: number;
  originX: number;
  originY: number;
  active?: number;
  closest: Point[];
  velocityX: number;
  velocityY: number;
};

function Header() {
  const headerRef = useRef<HTMLDivElement | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const header = headerRef.current;

    const canvas = canvasRef.current;

    if (!header || !canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const headerElement = header;
    const canvasElement = canvas;
    const context = ctx;

    let width = window.innerWidth;

    let height = window.innerHeight;

    let animationFrame: number;

    let animateHeader = true;

    const target = {
      x: width / 2,
      y: height / 2,
    };

    header.style.height = `${height}px`;

    canvas.width = width;

    canvas.height = height;

    const points: Point[] = [];

    for (let x = 0; x < width; x += width / 20) {
      for (let y = 0; y < height; y += height / 20) {
        points.push({
          x: x + Math.random() * (width / 20),

          y: y + Math.random() * (height / 20),

          originX: x,

          originY: y,

          closest: [],

          velocityX: (Math.random() - 0.5) * 0.5,

          velocityY: (Math.random() - 0.5) * 0.5,
        });
      }
    }

    points.forEach((p1) => {
      const sorted = [...points]
        .filter((p2) => p1 !== p2)

        .sort((a, b) => getDistance(p1, a) - getDistance(p1, b));

      p1.closest = sorted.slice(0, 5);
    });

    function animate() {
      if (animateHeader) {
        context.clearRect(0, 0, width, height);

        points.forEach((point) => {
          const dist = Math.sqrt(getDistance(target, point));

          point.active =
            dist < 80 ? 0.3 : dist < 140 ? 0.1 : dist < 220 ? 0.02 : 0;

          drawLines(point);

          drawCircle(point);

          point.x += point.velocityX;

          point.y += point.velocityY;

          if (point.x > point.originX + 50 || point.x < point.originX - 50) {
            point.velocityX *= -1;
          }

          if (point.y > point.originY + 50 || point.y < point.originY - 50) {
            point.velocityY *= -1;
          }
        });
      }

      animationFrame = requestAnimationFrame(animate);
    }

    function drawLines(point: Point) {
      if (!point.active) return;

      point.closest.forEach((close) => {
        context.beginPath();

        context.moveTo(point.x, point.y);

        context.lineTo(close.x, close.y);

        context.strokeStyle = `rgba(
            156,
            217,
            249,
            ${point.active}
          )`;

        context.stroke();
      });
    }

    function drawCircle(point: Point) {
      if (!point.active) return;

      context.beginPath();

      context.arc(point.x, point.y, 2, 0, Math.PI * 2);

      context.fillStyle = `rgba(
        156,
        217,
        249,
        ${point.active}
      )`;

      context.fill();
    }

    function mouseMove(e: MouseEvent) {
      target.x = e.clientX;

      target.y = e.clientY;
    }

    function resize() {
      width = window.innerWidth;

      height = window.innerHeight;

      canvasElement.width = width;

      canvasElement.height = height;

      headerElement.style.height = `${height}px`;
    }

    function scrollCheck() {
      animateHeader = window.scrollY < height;
    }

    window.addEventListener("mousemove", mouseMove);

    window.addEventListener("resize", resize);

    window.addEventListener("scroll", scrollCheck);

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("mousemove", mouseMove);

      window.removeEventListener("resize", resize);

      window.removeEventListener("scroll", scrollCheck);
    };
  }, []);

  const texts = { es, en };

  type Lang = "es" | "en";

  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const interval = setInterval(() => {
      setLang((prev) => (prev === "es" ? "en" : "es"));
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.textContainer}>
        <h1 className={styles.title}>Zahid Tejeda Amaro</h1>
        <h2 key={lang} className={styles.subtitle}>
          {texts[lang].header.subtitle}
        </h2>
      </div>
      <a href="#about" className={styles.button}>
        {texts[lang].header.button}
      </a>
    </header>
  );
}

function getDistance(
  p1: {
    x: number;
    y: number;
  },
  p2: {
    x: number;
    y: number;
  },
) {
  return (p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2;
}

export default Header;

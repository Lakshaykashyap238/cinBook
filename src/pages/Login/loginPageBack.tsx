import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./LoginPageBack.css";

/* =====================================================
   TMDB SETUP
   .env file me add karo:
     Vite : VITE_TMDB_API_KEY=your_key
     CRA  : REACT_APP_TMDB_API_KEY=your_key (neeche line badal do)
===================================================== */
const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

interface Poster {
  id: number | string;
  path: string;
  title: string; // selected language me movie ka naam
}

// Fallback (API key na ho / API fail ho): sirf posters, bina naam
const fallbackFiles = [
  "8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
  "qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  "1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  "d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
  "udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  "oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  "t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
  "5weKu49pzJCt06OPpjvT80efnQj.jpg",
  "74xTEgt7R36Fpooo50r9T25onhq.jpg",
  "or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  "8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg",
  "xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
  "q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  "rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
  "bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
  "k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
  "2CAL2433ZeIihfX1Hb2139CX0pW.jpg",
  "q719jXXEzOoYaps6babgKnONONX.jpg",
  "jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
  "xBHvZcjRiWyobQ9kxBhO6B2dtRI.jpg",
  "7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
  "6Wdl9N6dL0Hi0T1qJLWSz6gMLbd.jpg",
  "aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
  "zGVbrulkupqpbwgiNedkJPyQum4.jpg",
  "yF1eOkaYvwiORauRCPWznV9xVvi.jpg",
  "wW7Wt5bXzPy4VOEE4LTIUDyDgBo.jpg",
  "9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  "5KCVkau1HEl7ZzfPsKAPM0sMiKc.jpg",
  "a1MlbLBk5Sy6YvMbSuKfwGlDVlb.jpg",
].map<Poster>((f) => ({ id: f, path: `/${f}`, title: "" }));

// Language -> TMDB locale
const TMDB_LOCALE: Record<string, string> = {
  English: "en-US",
  Hindi: "hi-IN",
};

// Per-language cache taaki switch karne par dobara fetch na ho
const cache = new Map<string, Poster[]>();

async function loadPosters(locale: string): Promise<Poster[]> {
  if (cache.has(locale)) return cache.get(locale)!;
  if (!TMDB_KEY) return fallbackFiles;

  try {
    const pages = [1, 2, 3];
    const results = await Promise.all(
      pages.map((p) =>
        fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_KEY}&language=${locale}&page=${p}`
        ).then((r) => r.json())
      )
    );

    const list: Poster[] = results
      .flatMap((r) => r.results ?? [])
      .filter((m: any) => m.poster_path)
      .map((m: any) => ({
        id: m.id,
        path: m.poster_path,
        title: m.title || m.original_title || "",
      }));

    const final = list.length ? list : fallbackFiles;
    cache.set(locale, final);
    return final;
  } catch {
    return fallbackFiles;
  }
}

interface LoginPageBackgroundProps {
  children: React.ReactNode;
}

const LoginPageBackground = ({ children }: LoginPageBackgroundProps) => {
  const { language } = useLanguage();
  const locale = TMDB_LOCALE[language] ?? "en-US";

  const [posters, setPosters] = useState<Poster[]>(fallbackFiles);
  const [columns, setColumns] = useState(7);
  const [rows, setRows] = useState(10);

  // Language change hote hi posters + naam dobara load
  useEffect(() => {
    let cancelled = false;
    loadPosters(locale).then((p) => {
      if (!cancelled) setPosters(p);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  // Responsive grid (poster ratio 2:3)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      let cols = 7;
      if (w <= 600) cols = w <= 360 ? 3 : 4;
      else if (w <= 1024) cols = 5;

      // tilt wrapper viewport se ~1.7x bada hai
      const cellW = (w * 1.7) / cols;
      const cellH = cellW * 1.5;
      setColumns(cols);
      setRows(Math.ceil((h * 1.9) / cellH) + 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = columns * rows;
  const items = Array.from({ length: total }, (_, i) => posters[i % posters.length]);

  const renderGrid = (prefix: string, eager: boolean) => (
    <div
      className="login-movie-background"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((p, i) => (
        <div className="movie-poster" key={`${prefix}-${i}`}>
          <img
            src={`https://image.tmdb.org/t/p/w500${p.path}`}
            alt=""
            loading={eager && i < 20 ? "eager" : "lazy"}
            decoding="async"
          />
          {p.title && <span className="movie-poster-title">{p.title}</span>}
        </div>
      ))}
    </div>
  );

  return (
    <main className="login-page-background" lang={locale}>
      {/* CINEMATIC MOVIE BACKGROUND */}
      <div className="login-movie-viewport" aria-hidden="true">
        <div className="login-movie-tilt">
          <div className="login-movie-motion">
            {renderGrid("first", true)}
            {/* identical copy = seamless loop */}
            {renderGrid("second", false)}
          </div>
        </div>
      </div>

      <div className="login-background-overlay" />
      <div className="login-glow login-glow-one" />
      <div className="login-glow login-glow-two" />

      <div className="login-page-content">{children}</div>
    </main>
  );
};

export default LoginPageBackground;
/**
 * Peças visuais da identidade Lavoura (mesma linguagem do site da franquia
 * e do Delivery): fundo verde-noite com bolhas de sabão e tambor de máquina
 * girando, título com tarja verde + palavra laranja trocando sozinha, faixa
 * infinita e rodapé. Feito só com CSS (src/styles/lavoura.css) + hooks.
 */
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";

const HERO_WORDS = ["café", "brinquedoteca", "coworking", "carinho", "conforto", "experiência"];

/* ── Bolhas de sabão subindo ── */
function Bubbles({ quantidade = 14 }: { quantidade?: number }) {
  const bolhas = useMemo(
    () =>
      Array.from({ length: quantidade }, (_, i) => {
        const r = (n: number) => {
          const s = Math.sin(i * 9301 + n * 49297) * 233280;
          return s - Math.floor(s);
        };
        return {
          left: r(1) * 100,
          tamanho: 8 + r(2) * 34,
          duracao: 9 + r(3) * 10,
          atraso: r(4) * -18,
          deriva: (r(5) - 0.5) * 80,
        };
      }),
    [quantidade],
  );

  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: 2, overflow: "hidden", pointerEvents: "none" }}>
      {bolhas.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={
            {
              left: `${b.left}%`,
              width: b.tamanho,
              height: b.tamanho,
              "--dur": `${b.duracao}s`,
              "--delay": `${b.atraso}s`,
              "--drift": `${b.deriva}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ── Tambor de máquina girando ── */
function DrumRing() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        top: "-9rem",
        right: "-9rem",
        width: "24rem",
        height: "24rem",
        zIndex: 1,
        opacity: 0.7,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 400 400" className="spin-slow" style={{ position: "absolute", inset: 0 }}>
        <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
        <circle
          cx="200"
          cy="200"
          r="170"
          fill="none"
          stroke="rgba(225,124,76,0.35)"
          strokeWidth="3"
          strokeDasharray="2 16"
          strokeLinecap="round"
        />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x="194"
            y="22"
            width="12"
            height="34"
            rx="6"
            fill="rgba(255,255,255,0.12)"
            transform={`rotate(${i * 120} 200 200)`}
          />
        ))}
      </svg>
      <svg viewBox="0 0 400 400" className="spin-slow-reverse" style={{ position: "absolute", inset: 0 }}>
        <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
        <circle
          cx="200"
          cy="200"
          r="120"
          fill="none"
          stroke="rgba(225,124,76,0.5)"
          strokeWidth="2"
          strokeDasharray="60 320"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ── Manchas de luz laranja/azul flutuando ── */
function GlowOrbs() {
  const orb = (estilo: CSSProperties, cor: string, tamanho: number, blur: number, atraso = "0s") => (
    <div className="float-slow" style={{ position: "absolute", animationDelay: atraso, ...estilo }}>
      <div
        className="pulse-soft"
        style={{ width: tamanho, height: tamanho, borderRadius: 999, background: cor, filter: `blur(${blur}px)` }}
      />
    </div>
  );
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {orb({ bottom: "-6rem", left: "20%" }, "rgba(225,124,76,0.22)", 300, 100)}
      {orb({ top: "8%", right: "-4rem" }, "rgba(92,181,230,0.16)", 220, 90, "-3s")}
    </div>
  );
}

/* ── Palavras entrando uma a uma ── */
function MaskWords({ texto, atraso = 0 }: { texto: string; atraso?: number }) {
  const palavras = texto.split(" ");
  return (
    <span aria-label={texto}>
      {palavras.map((p, i) => (
        <span key={`${p}-${i}`} aria-hidden className="mask-word">
          <span style={{ animationDelay: `${atraso + i * 0.06}s` }}>
            {p}
            {i < palavras.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ── "[palavra]!" trocando sozinha a cada ~2,4s ── */
function PalavraRotativa() {
  const [indice, setIndice] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setIndice((i) => (i + 1) % HERO_WORDS.length), 2400);
    return () => clearTimeout(id);
  }, [indice]);
  const palavra = HERO_WORDS[indice];

  return (
    <span className="lv-rotator">
      <span className="lv-rotator-slot" aria-live="polite">
        <span className="mask-word">
          <span key={palavra}>
            <span className="imp">{palavra}!</span>
          </span>
        </span>
      </span>
      <span className="lv-dots" aria-hidden>
        {HERO_WORDS.map((p, i) => (
          <span key={p} className={i === indice ? "on" : ""} />
        ))}
      </span>
    </span>
  );
}

/* ── Onda separando o hero escuro do conteúdo claro ── */
function OndaDivisoria() {
  return (
    <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: -1, zIndex: 3, lineHeight: 0 }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 50 }}>
        <path d="M0,48 C240,88 480,8 720,32 C960,56 1200,80 1440,40 L1440,80 L0,80 Z" fill="#fdfdfd" />
      </svg>
    </div>
  );
}

/* ── Hero completo das páginas da marca ── */
export function LavouraHero({ status, emBreve = false }: { status: string; emBreve?: boolean }) {
  return (
    <header className="lv-hero">
      <div aria-hidden className="grain hero-bg" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div className="hero-pattern" style={{ position: "absolute", inset: 0 }} />
        <GlowOrbs />
        <Bubbles quantidade={14} />
        <DrumRing />
      </div>

      <div className="lv-hero-inner">
        <img
          src="/lavoura-logo-branco.svg"
          alt="Lavoura Lavanderia de Autosserviço"
          width={160}
          height={48}
          className="lv-logo enter-up"
        />

        <div className="kicker enter-up" style={{ marginTop: "1.9rem", animationDelay: "0.08s" }}>
          Lavanderia de autosserviço
        </div>

        <h1 className="ttl" style={{ marginTop: "1.1rem", fontSize: "clamp(40px, 12.5vw, 68px)" }}>
          <span className="tarja">
            <MaskWords texto="Aqui tem" atraso={0.2} />
          </span>
          <PalavraRotativa />
        </h1>

        <div className="enter-up" style={{ marginTop: "1.5rem", animationDelay: "0.45s" }}>
          <span className="tag-glass">
            <span className={`lv-live-dot${emBreve ? " lv-live-dot-soon" : ""}`} aria-hidden />
            {status}
          </span>
        </div>
      </div>

      <OndaDivisoria />
    </header>
  );
}

/* ── Faixa infinita de palavras ── */
export function LavouraMarquee({ palavras }: { palavras: string[] }) {
  const linha = (oculta?: boolean) => (
    <div aria-hidden={oculta} style={{ display: "flex", flexShrink: 0 }}>
      {palavras.map((p) => (
        <span key={p} className="lv-marquee-item">
          {p}
        </span>
      ))}
    </div>
  );
  return (
    <div className="lv-marquee">
      <div className="lv-marquee-track">
        {linha()}
        {linha(true)}
      </div>
    </div>
  );
}

/* ── Rodapé ── */
export function LavouraFooter() {
  return (
    <footer className="lv-footer enter-up" style={{ animationDelay: "0.9s" }}>
      <img src="/lavoura-logo-verde.svg" alt="" width={120} height={32} />
      <span>© {new Date().getFullYear()} Lavanderia Lavoura</span>
    </footer>
  );
}

export function LavouraPage({ children }: { children: ReactNode }) {
  return <div className="lv-page">{children}</div>;
}

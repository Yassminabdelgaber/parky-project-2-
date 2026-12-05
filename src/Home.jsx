import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";

// ===== روابط قابلة للتعديل =====
const APP_STORE_URL = "https://apps.apple.com/"; // ضعي رابط التطبيق الحقيقي
const PLAY_STORE_URL = "https://play.google.com/store"; // ضعي رابط التطبيق الحقيقي

function MiniFeatureIcon({ index }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (index) {
    case 0:
      return (
        <svg {...props}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 1:
      return (
        <svg {...props}>
          <rect width="5" height="5" x="3" y="3" rx="1" />
          <rect width="5" height="5" x="16" y="3" rx="1" />
          <rect width="5" height="5" x="3" y="16" rx="1" />
          <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
          <path d="M21 21v.01" />
          <path d="M12 7v3a2 2 0 0 1-2 2H7" />
          <path d="M3 12h.01" />
          <path d="M12 3h.01" />
          <path d="M12 16v.01" />
          <path d="M16 12h1" />
          <path d="M21 12v.01" />
          <path d="M12 21v-1" />
        </svg>
      );
    case 2:
      return (
        <svg {...props}>
          <rect width="20" height="14" x="2" y="5" rx="2" />
          <line x1="2" x2="22" y1="10" y2="10" />
        </svg>
      );
    case 3:
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 4:
      return (
        <svg {...props}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
      );
  }
}

function StepMicroUi({ index }) {
  if (index === 0) {
    return (
      <div className="step-ui step-ui-network" aria-hidden="true">
        <div className="net-track">
          <span className="net-node is-driver">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
              <circle cx="7" cy="17" r="2" />
              <path d="M9 17h6" />
              <circle cx="17" cy="17" r="2" />
            </svg>
          </span>
          <span className="net-link">
            <i className="net-pulse" />
          </span>
          <span className="net-node is-hub">
            <span className="net-hub-ring" />
            <span>P</span>
          </span>
          <span className="net-link">
            <i className="net-pulse is-delayed" />
          </span>
          <span className="net-node is-pin">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="step-ui step-ui-qr" aria-hidden="true">
        <div className="qr-mini-box">
          <span className="qr-corner tl" />
          <span className="qr-corner tr" />
          <span className="qr-corner bl" />
          <span className="qr-corner br" />
          <svg className="qr-mini-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="5" height="5" x="3" y="3" rx="1" />
            <rect width="5" height="5" x="16" y="3" rx="1" />
            <rect width="5" height="5" x="3" y="16" rx="1" />
            <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
            <path d="M12 7v3a2 2 0 0 1-2 2H7" />
            <path d="M16 12h2" />
            <path d="M12 16v2" />
            <path d="M21 21v.01" />
          </svg>
          <span className="qr-scan-beam" />
        </div>
        <span className="qr-ready-dot" />
      </div>
    );
  }

  return (
    <div className="step-ui step-ui-bars" aria-hidden="true">
      <div className="bars-mini-wrap">
        <span className="bars-live-dot" />
        <div className="bars-mini-chart">
          <span className="bar b1" />
          <span className="bar b2" />
          <span className="bar b3" />
          <span className="bar b4" />
        </div>
        <div className="bars-mini-dots">
          <i className="on" />
          <i className="on" />
          <i />
        </div>
      </div>
    </div>
  );
}

function FlipArrowIcon() {
  return (
    <svg
      className="mini-arrow-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const barColors = ["#2f6fe8", "#ffb400", "#0b1a5c"];
const spots = [false, true, false, false, false, true, false, false]; // true = مشغول

const joinFields = [
  { name: "fullName", type: "text" },
  { name: "phone", type: "tel" },
  { name: "email", type: "email" },
  { name: "garageName", type: "text" },
  { name: "address", type: "text", full: true },
  { name: "spots", type: "number" },
];

const guardFields = [
  { name: "ownerName", type: "text" },
  { name: "ownerPhone", type: "tel" },
  { name: "ownerEmail", type: "email" },
  { name: "garageName", type: "text" },
  { name: "guardName", type: "text", full: true },
  { name: "guardPhone", type: "tel" },
  { name: "guardId", type: "text", maxLength: 14, pattern: "[0-9]{14}" },
  { name: "shift", type: "select" },
  { name: "startDate", type: "date" },
];

// رمز QR تجريبي للمعاينة — استبدليه بصورة QR حقيقية (<img src="/qr.png" />)
const QR_N = 25;
const QR_PATH = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const origins = [[0, 0], [0, QR_N - 7], [QR_N - 7, 0]];
  let d = "";
  for (let r = 0; r < QR_N; r++) {
    for (let c = 0; c < QR_N; c++) {
      let on = rnd() > 0.5;
      for (const [or, oc] of origins) {
        const rr = r - or, cc = c - oc;
        if (rr >= -1 && rr <= 7 && cc >= -1 && cc <= 7) {
          if (rr < 0 || rr > 6 || cc < 0 || cc > 6) on = false;
          else {
            const dist = Math.max(Math.abs(rr - 3), Math.abs(cc - 3));
            on = dist === 3 || dist <= 1;
          }
        }
      }
      if (on) d += `M${c} ${r}h1v1h-1z`;
    }
  }
  return d;
})();


export default function Home() {
  const { lang, t } = useOutletContext();

  const [form, setForm] = useState({});
  const [sent, setSent] = useState(false);
  const [guardForm, setGuardForm] = useState({});
  const [guardSent, setGuardSent] = useState(false);
  const [flippedCards, setFlippedCards] = useState({});
  const [flippedSteps, setFlippedSteps] = useState({});
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const targets = Array.from(root.querySelectorAll("[data-reveal]"));
    if (!targets.length) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const revealImmediately = (el) => {
      el.classList.add("is-visible", "is-settled");
    };

    if (prefersReduced) {
      targets.forEach(revealImmediately);
      return undefined;
    }

    const timers = new Set();

    const scheduleSettle = (el) => {
      if (el.classList.contains("is-settled")) return;
      const delay = Number(el.dataset.revealDelay || 0);
      const timer = window.setTimeout(() => {
        el.classList.add("is-settled");
        timers.delete(timer);
      }, 660 + delay);
      timers.add(timer);
    };

    const activate = (el) => {
      if (el.classList.contains("is-visible")) {
        scheduleSettle(el);
        return;
      }
      el.classList.add("is-visible");
      scheduleSettle(el);
    };

    const checkInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      targets.forEach((el) => {
        if (el.classList.contains("is-settled")) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0) {
          revealImmediately(el);
        } else if (rect.top <= vh * 0.96) {
          activate(el);
        }
      });
    };

    // Re-run settlement for anything already visible (e.g., StrictMode remount)
    targets.forEach((el) => {
      if (el.classList.contains("is-visible") && !el.classList.contains("is-settled")) {
        scheduleSettle(el);
      }
    });

    // Reveal elements already in or above the viewport right away
    const rafId = window.requestAnimationFrame(checkInView);

    let observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activate(entry.target);
              observer.unobserve(entry.target);
            } else if (entry.boundingClientRect.bottom < 0) {
              revealImmediately(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 20px 0px" }
      );
      targets.forEach((el) => {
        if (!el.classList.contains("is-settled")) {
          observer.observe(el);
        }
      });
    } else {
      targets.forEach(revealImmediately);
    }

    let scrollTicking = false;
    const onScrollOrResize = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        scrollTicking = false;
        checkInView();
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      timers.forEach((tId) => window.clearTimeout(tId));
    };
  }, [lang]);

  const toggleMiniCard = (index) =>
    setFlippedCards((prev) => ({ ...prev, [index]: !prev[index] }));

  const toggleStepCard = (index) =>
    setFlippedSteps((prev) => ({ ...prev, [index]: !prev[index] }));

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Partner request:", form); // اربطيه هنا بالـ API بتاعك
    setSent(true);
  };

  const handleGuardChange = (e) =>
    setGuardForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleGuardSubmit = (e) => {
    e.preventDefault();
    console.log("Guard request:", guardForm); // اربطيه هنا بالـ API بتاعك
    setGuardSent(true);
  };

  return (
    <div ref={pageRef}>
      {/* About */}
      <section className="how-section" id="about">
        <div className="section-heading">
          <h2>{t.about.title}</h2>
          <p>{t.about.lead}</p>
        </div>

        {/* ضعي صورتك في public/garage-gate.jpg وهتظهر هنا تلقائي */}
        <div className="scene"></div>

        <div className="steps-grid">
          {t.about.steps.map((s, i) => {
            const isFlipped = !!flippedSteps[i];

            return (
              <button
                type="button"
                className={isFlipped ? "step-card is-flipped" : "step-card"}
                key={s.title}
                aria-pressed={isFlipped}
                onClick={() => {
                  // اللمس على الموبايل فقط؛ الكمبيوتر يستخدم Hover
                  if (window.matchMedia("(hover: none)").matches) {
                    toggleStepCard(i);
                  }
                }}
                data-reveal=""
                data-reveal-delay={i * 100}
                style={{ "--reveal-delay": `${i * 100}ms` }}
              >
                <span className="step-card-inner">
                  <span className="step-face step-front">
                    <StepMicroUi index={i} />
                  </span>

                  <span className="step-face step-back">
                    <span className="step-back-title">{s.title}</span>
                    <span className="step-back-text">{s.text}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p
          className="how-note"
          data-reveal=""
          data-reveal-delay="280"
          style={{ "--reveal-delay": "280ms" }}
        >
          {t.about.note}
        </p>
      </section>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-bar"></div>
          <span className="hero-label">{t.hero.label}</span>
          <h1>{t.hero.title}</h1>
          <p>{t.hero.text}</p>
          <div className="hero-buttons">
            <a href="#join" className="primary-btn">{t.hero.join}</a>
            <a href="#features" className="secondary-btn">{t.hero.explore}</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dash-card">
            <div className="dash-head">
              <h3>{t.hero.dashTitle}</h3>
              <span className="live-status">{t.hero.live}</span>
            </div>
            <div className="dash-stats">
              <div><strong>75%</strong><small>{t.hero.occupancy}</small></div>
              <div><strong>18</strong><small>{t.hero.available}</small></div>
              <div><strong>24</strong><small>{t.hero.total}</small></div>
            </div>
            <div className="dash-spots">
              {spots.map((busy, i) => (
                <i key={i} className={busy ? "busy" : ""}></i>
              ))}
            </div>
          </div>
          <div className="dash-note">{t.hero.note}</div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section" id="benefits">
        {t.benefits.map((b) => (
          <div className="benefit-item" key={b.title}>
            <h2>{b.title}</h2>
            <p>{b.text}</p>
          </div>
        ))}
      </section>

     

      {/* Features (dark) */}
      <section className="features-dark" id="features">
        <div className="section-heading">
          <span className="pill-label">{t.features.pill}</span>
          <h2>{t.features.title}</h2>
          <p>{t.features.lead}</p>
        </div>

        <div className="admin-card" data-reveal="">
          <div className="admin-text">
            <span className="admin-tag">{t.features.adminTag}</span>
            <h3>{t.features.adminTitle}</h3>
            <p>{t.features.adminText}</p>
            <ul className="admin-checks">
              {t.features.adminChecks.map((c) => (
                <li key={c}>
                  <span className="tick">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <a href="#guard" className="dark-btn">{t.features.adminBtn}</a>
          </div>

          <div className="guard-mock">
            <div className="guard-head">
              <span className="guard-avatar">{lang === "ar" ? "أ" : "A"}</span>
              <div>
                <strong>{t.features.guardName}</strong>
                <small>{t.features.guardRole}</small>
              </div>
              <span className="guard-badge">{t.features.inService}</span>
            </div>
            <div className="guard-stats">
              <div><strong>24</strong><small>{t.features.entriesToday}</small></div>
              <div><strong className="blue">18</strong><small>{t.features.exitsToday}</small></div>
              <div><strong className="brown">75%</strong><small>{t.features.occupancy}</small></div>
            </div>
            <div className="guard-log"><span>{t.features.log1}</span><small>09:42</small></div>
            <div className="guard-log"><span>{t.features.log2}</span><small>09:15</small></div>
            <button type="button" className="guard-qr">{t.features.scanQr}</button>
          </div>
        </div>

        <div className="mini-grid">
          {t.features.mini.map((f, i) => {
            const isFlipped = !!flippedCards[i];
            return (
              <button
                type="button"
                key={f.title}
                className={isFlipped ? "mini-card is-flipped" : "mini-card"}
                onClick={() => toggleMiniCard(i)}
                aria-pressed={isFlipped}
                data-reveal=""
                data-reveal-delay={i * 75}
                style={{ "--reveal-delay": `${i * 75}ms` }}
              >
                <span className="mini-card-inner">
                  <span className="mini-face mini-front">
                    <span className="mini-front-top">
                      <span className="mini-icon">
                        <MiniFeatureIcon index={i} />
                      </span>
                      <span className="mini-arrow" aria-hidden="true">
                        <FlipArrowIcon />
                      </span>
                    </span>
                    <span className="mini-title">{f.title}</span>
                  </span>

                  <span className="mini-face mini-back">
                    <span className="mini-back-top">
                      <span className="mini-back-title">{f.title}</span>
                      <span className="mini-arrow is-back" aria-hidden="true">
                        <FlipArrowIcon />
                      </span>
                    </span>
                    <span className="mini-desc">{f.text}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Growth (light) */}
      <div className="growth-marquee" dir="ltr">
  <div className="growth-marquee-track">

    {[0, 1].map((group) => (
      <div
        className="growth-marquee-group"
        key={group}
        aria-hidden={group === 1}
      >
        {t.growth.items.map((g, i) => (
          <div
            className={`growth-card growth-card-${i + 1}`}
            key={`${group}-${g.title}`}
            dir="rtl"
          >
            <span className="growth-icon">
              {["↗", "⌁", "✦"][i % 3]}
            </span>

            <div className="growth-card-content">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>

            <span className="growth-card-decoration">
              PARKY
            </span>
          </div>
        ))}
      </div>
    ))}

  </div>
</div>

      {/* Why Parky */}
      <section className="why-section">
        <div className="section-heading">
          <h2>{t.why.title}</h2>
          <p>{t.why.sub}</p>
        </div>
        <div className="growth-grid">
          {t.why.items.map((r, i) => (
            <div
              className="growth-card"
              key={r.title}
              data-reveal=""
              data-reveal-delay={i * 95}
              style={{ "--bar": barColors[i], "--reveal-delay": `${i * 95}ms` }}
            >
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 steps */}
      <section className="start-section" id="how">
        <div className="section-heading">
          <h2>{t.start.title}</h2>
        </div>
        <div className="start-grid">
          {t.start.steps.map((st, i) => (
            <div
              className="start-card"
              key={st.title}
              data-reveal=""
              data-reveal-delay={i * 90}
              style={{ "--reveal-delay": `${i * 90}ms` }}
            >
              <span className="start-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech */}
      <section className="tech-section">
        <div className="section-heading">
          <h2>{t.tech.title}</h2>
          <p>{t.tech.lead}</p>
        </div>
        <div className="tech-grid">
          {t.tech.items.map((x, i) => (
            <div
              className="tech-card"
              key={x.title}
              data-reveal=""
              data-reveal-delay={i * 85}
              style={{ "--reveal-delay": `${i * 85}ms` }}
            >
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Join form */}
      <section className="join-section" id="join">
        <div className="join-text">
          <h2>{t.join.title}</h2>
          <p>{t.join.text}</p>
          <small>{t.join.note}</small>
        </div>

        <div className="join-card" data-reveal="">
          <h3>{t.join.formTitle}</h3>
          <p className="join-sub">{t.join.formSub}</p>

          {sent ? (
            <div className="join-done">{t.join.done}</div>
          ) : (
            <form className="join-form" onSubmit={handleSubmit}>
              {joinFields.map((f) => (
                <label key={f.name} className={f.full ? "field full" : "field"}>
                  <span>{t.join.fields[f.name].label}</span>
                  <input
                    name={f.name}
                    type={f.type}
                    placeholder={t.join.fields[f.name].ph}
                    value={form[f.name] || ""}
                    onChange={handleChange}
                    required
                  />
                </label>
              ))}

              <label className="field">
                <span>{t.join.typeLabel}</span>
                <select name="type" value={form.type || ""} onChange={handleChange} required>
                  <option value="" disabled>{t.join.typePh}</option>
                  {t.join.typeOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </label>

              <button type="submit" className="join-submit">{t.join.submit}</button>
              <small className="join-foot">{t.join.foot}</small>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <h2>{t.faq.title}</h2>
        <div className="faq-list">
          {t.faq.items.map((f, i) => (
            <details
              className="faq-item"
              key={f.q}
              data-reveal=""
              data-reveal-delay={i * 70}
              style={{ "--reveal-delay": `${i * 70}ms` }}
            >
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Download app */}
      <section className="app-section" id="app">
        <div className="section-heading">
          <h2>{t.app.title}</h2>
          <p>{t.app.sub}</p>
        </div>

        <div className="app-card" data-reveal="">
          <div className="app-info">
            <h3>{t.app.cardTitle}</h3>
            <p>{t.app.cardText}</p>
            <ul className="app-checks">
              {t.app.checks.map((c) => (
                <li key={c}>
                  <span className="app-tick">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="store-btns">
              <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="store-btn">{t.app.ios}</a>
              <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="store-btn">{t.app.android}</a>
            </div>
          </div>

          <div className="qr-card">
            <h4>{t.app.qrTitle}</h4>
            <small>{t.app.qrSub}</small>
            <svg className="qr-svg" viewBox={`-1 -1 ${QR_N + 2} ${QR_N + 2}`} role="img" aria-label="QR">
              <rect x="-1" y="-1" width={QR_N + 2} height={QR_N + 2} fill="#fff" />
              <path d={QR_PATH} fill="#000" />
            </svg>
            <small>{t.app.qrDemo}</small>
            <span className="qr-link">{t.app.qrLink}</span>
          </div>
        </div>

        <p className="app-note">{t.app.note}</p>
      </section>

      {/* Guard request - page header */}
      <section className="page-head" id="guard">
        <div className="crumbs">
          <a href="#home">{t.guard.crumbHome}</a>
          <span>/</span>
          <em>{t.guard.title}</em>
        </div>
        <h2>{t.guard.title}</h2>
        <span className="head-pill">{t.guard.pill}</span>
      </section>

      {/* Guard request - form */}
      <section className="join-section">
        <div className="join-text">
          <h2>{t.guard.heading}</h2>
          <p>{t.guard.text}</p>
          <small>{t.guard.note}</small>
        </div>

        <div className="join-card" data-reveal="">
          <h3>{t.guard.title}</h3>
          <p className="join-sub">{t.guard.formSub}</p>

          {guardSent ? (
            <div className="join-done">{t.guard.done}</div>
          ) : (
            <form className="join-form" onSubmit={handleGuardSubmit}>
              {guardFields.map((f) => (
                <label key={f.name} className={f.full ? "field full" : "field"}>
                  <span>{t.guard.fields[f.name].label}</span>
                  {f.type === "select" ? (
                    <select
                      name={f.name}
                      value={guardForm[f.name] || ""}
                      onChange={handleGuardChange}
                      required
                    >
                      <option value="" disabled>{t.guard.fields[f.name].ph}</option>
                      {t.guard.shiftOptions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      name={f.name}
                      type={f.type}
                      placeholder={t.guard.fields[f.name].ph}
                      maxLength={f.maxLength}
                      pattern={f.pattern}
                      value={guardForm[f.name] || ""}
                      onChange={handleGuardChange}
                      required
                    />
                  )}
                </label>
              ))}
              <button type="submit" className="join-submit">{t.guard.submit}</button>
              <small className="join-foot">{t.guard.foot}</small>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}

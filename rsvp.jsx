import { useState, useEffect } from "react";

const COLORS = {
  parchment: "#F5E6C3",
  warmOrange: "#D4711A",
  deepOrange: "#B85C0E",
  olive: "#6B7A2A",
  darkOlive: "#4A5520",
  brown: "#3D2B1F",
  teal: "#3A9DA8",
  mustard: "#C9961A",
  cream: "#FFF8E7",
  poolBlue: "#5BC4D0",
};

const GF = "https://fonts.googleapis.com/css2?family=Pacifico&family=Lobster&family=Alfa+Slab+One&family=Josefin+Sans:wght@400;600;700&display=swap";

export default function RSVP() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    attending: null,
    plusOne: false,
    plusOneName: "",
    costume: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [rsvps, setRsvps] = useState([]);
  const [adminMode, setAdminMode] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminError, setAdminError] = useState(false);
  const [headerClicks, setHeaderClicks] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = GF;
    link.onload = () => setFontLoaded(true);
    document.head.appendChild(link);
    loadRsvps();
  }, []);

  async function loadRsvps() {
    try {
      const result = await window.storage.get("housewarming_rsvps");
      if (result) setRsvps(JSON.parse(result.value));
    } catch {}
  }

  async function saveRsvp(newRsvp) {
    try {
      const updated = [...rsvps, newRsvp];
      await window.storage.set("housewarming_rsvps", JSON.stringify(updated));
      setRsvps(updated);
    } catch {}
  }

  async function deleteRsvp(idx) {
    const updated = rsvps.filter((_, i) => i !== idx);
    await window.storage.set("housewarming_rsvps", JSON.stringify(updated));
    setRsvps(updated);
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit() {
    if (!form.name || form.attending === null) return;
    setLoading(true);
    const entry = { ...form, timestamp: new Date().toISOString() };
    await saveRsvp(entry);
    setLoading(false);
    setSubmitted(true);
  }

  function handleHeaderClick() {
    const next = headerClicks + 1;
    setHeaderClicks(next);
    if (next >= 5) {
      setShowAdminLogin(true);
      setHeaderClicks(0);
    }
  }

  function handleAdminLogin() {
    if (adminPass === "nacka2025") {
      setAdminMode(true);
      setShowAdminLogin(false);
      setAdminError(false);
    } else {
      setAdminError(true);
    }
  }

  const attending = rsvps.filter(r => r.attending === "yes");
  const notAttending = rsvps.filter(r => r.attending === "no");
  const totalGuests = attending.reduce((sum, r) => sum + 1 + (r.plusOne ? 1 : 0), 0);

  const styles = {
    page: {
      minHeight: "100vh",
      background: `linear-gradient(160deg, #2C1A0E 0%, #3D2B1F 40%, #1A3030 100%)`,
      fontFamily: "'Josefin Sans', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "0 0 60px 0",
      position: "relative",
      overflow: "hidden",
    },
    sunburst: {
      position: "absolute",
      top: -80,
      left: "50%",
      transform: "translateX(-50%)",
      width: 600,
      height: 600,
      background: "conic-gradient(from 0deg, #D4711A22, #C9961A44, #D4711A22, #C9961A44, #D4711A22, #C9961A44, #D4711A22, #C9961A44, #D4711A22, #C9961A44, #D4711A22, #C9961A44)",
      borderRadius: "50%",
      zIndex: 0,
      opacity: 0.4,
    },
    header: {
      width: "100%",
      maxWidth: 480,
      textAlign: "center",
      padding: "40px 20px 20px",
      position: "relative",
      zIndex: 2,
      cursor: "pointer",
      userSelect: "none",
    },
    subtitle: {
      fontFamily: "'Pacifico', cursive",
      fontSize: 15,
      color: COLORS.mustard,
      letterSpacing: 6,
      textTransform: "uppercase",
      marginBottom: 6,
    },
    title: {
      fontFamily: "'Pacifico', cursive",
      fontSize: 52,
      lineHeight: 1.1,
      background: `linear-gradient(135deg, ${COLORS.mustard} 0%, ${COLORS.warmOrange} 50%, #FF9A3C 100%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      margin: "0 0 4px",
      filter: "drop-shadow(0 2px 8px rgba(212,113,26,0.5))",
    },
    titleSub: {
      fontFamily: "'Pacifico', cursive",
      fontSize: 36,
      background: `linear-gradient(135deg, #FF9A3C 0%, ${COLORS.mustard} 100%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      margin: 0,
    },
    tagline: {
      marginTop: 12,
      background: `linear-gradient(90deg, ${COLORS.olive}, ${COLORS.darkOlive})`,
      borderRadius: 30,
      padding: "6px 20px",
      display: "inline-block",
      fontSize: 12,
      color: "#D4E8A0",
      letterSpacing: 2,
      fontWeight: 700,
      textTransform: "uppercase",
    },
    detailsBar: {
      width: "100%",
      maxWidth: 480,
      margin: "0 16px",
      background: `linear-gradient(90deg, ${COLORS.warmOrange}CC, ${COLORS.deepOrange}CC)`,
      borderRadius: 16,
      padding: "18px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      position: "relative",
      zIndex: 2,
      border: `2px solid ${COLORS.mustard}66`,
      backdropFilter: "blur(4px)",
    },
    detailRow: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      color: COLORS.cream,
      fontSize: 14,
      fontWeight: 600,
      letterSpacing: 1,
    },
    detailIcon: { fontSize: 18, width: 24, textAlign: "center" },
    weatherNote: {
      marginTop: 8,
      padding: "10px 14px",
      background: "rgba(0,0,0,0.25)",
      borderRadius: 10,
      fontSize: 12,
      color: "#FFD78A",
      lineHeight: 1.5,
      borderLeft: `3px solid ${COLORS.mustard}`,
    },
    card: {
      width: "100%",
      maxWidth: 480,
      background: `linear-gradient(160deg, ${COLORS.parchment} 0%, #EED9A8 100%)`,
      borderRadius: 24,
      padding: "32px 28px",
      position: "relative",
      zIndex: 2,
      boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 2px rgba(212,113,26,0.3)",
      overflow: "hidden",
    },
    cardPattern: {
      position: "absolute",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundImage: `radial-gradient(circle at 20% 20%, ${COLORS.warmOrange}11 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${COLORS.teal}11 0%, transparent 50%)`,
      pointerEvents: "none",
    },
    sectionTitle: {
      fontFamily: "'Alfa Slab One', serif",
      fontSize: 13,
      letterSpacing: 3,
      color: COLORS.darkOlive,
      textTransform: "uppercase",
      marginBottom: 10,
      marginTop: 0,
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: 10,
      border: `2px solid ${COLORS.mustard}66`,
      background: "rgba(255,255,255,0.7)",
      fontFamily: "'Josefin Sans', sans-serif",
      fontSize: 15,
      color: COLORS.brown,
      boxSizing: "border-box",
      outline: "none",
      transition: "border-color 0.2s, box-shadow 0.2s",
    },
    label: {
      display: "block",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 2,
      color: COLORS.darkOlive,
      textTransform: "uppercase",
      marginBottom: 5,
    },
    attendingBtn: (active, yes) => ({
      flex: 1,
      padding: "14px",
      borderRadius: 12,
      border: `2px solid ${active ? (yes ? COLORS.olive : "#CC4444") : COLORS.mustard + "55"}`,
      background: active
        ? yes
          ? `linear-gradient(135deg, ${COLORS.olive}, ${COLORS.darkOlive})`
          : "linear-gradient(135deg, #CC4444, #992222)"
        : "rgba(255,255,255,0.4)",
      color: active ? COLORS.cream : COLORS.brown,
      fontFamily: "'Alfa Slab One', serif",
      fontSize: 13,
      letterSpacing: 2,
      cursor: "pointer",
      transition: "all 0.2s",
      textTransform: "uppercase",
    }),
    submitBtn: {
      width: "100%",
      padding: "16px",
      borderRadius: 14,
      border: "none",
      background: `linear-gradient(135deg, ${COLORS.warmOrange}, ${COLORS.deepOrange})`,
      color: COLORS.cream,
      fontFamily: "'Alfa Slab One', serif",
      fontSize: 16,
      letterSpacing: 3,
      cursor: "pointer",
      boxShadow: `0 6px 24px ${COLORS.warmOrange}66`,
      transition: "transform 0.1s, box-shadow 0.2s",
      textTransform: "uppercase",
    },
    divider: {
      height: 2,
      background: `linear-gradient(90deg, transparent, ${COLORS.mustard}44, transparent)`,
      margin: "20px 0",
    },
    confetti: {
      textAlign: "center",
      padding: "40px 20px",
    },
    adminCard: {
      width: "100%",
      maxWidth: 480,
      background: "#1A1208",
      borderRadius: 16,
      padding: 24,
      color: COLORS.cream,
      zIndex: 2,
      position: "relative",
    },
  };

  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.sunburst} />
        <div style={{ ...styles.card, maxWidth: 420, marginTop: 60, textAlign: "center" }}>
          <div style={styles.cardPattern} />
          <div style={{ fontSize: 64, marginBottom: 16 }}>🪩</div>
          <h2 style={{ fontFamily: "'Pacifico', cursive", color: COLORS.warmOrange, fontSize: 32, margin: "0 0 12px" }}>
            {form.attending === "yes" ? "Vi ses snart!" : "Synd att du inte kan!"}
          </h2>
          <p style={{ color: COLORS.brown, fontSize: 16, lineHeight: 1.6 }}>
            {form.attending === "yes"
              ? `Fantastiskt ${form.name}! Vi ses den 30 maj 🎉 Kom ihåg peruk eller hatt!`
              : `Tråkigt ${form.name}, hoppas vi ses en annan gång!`}
          </p>
          {form.attending === "yes" && (
            <div style={{ marginTop: 16, background: `${COLORS.warmOrange}22`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: COLORS.darkOlive }}>
              📍 Nackanäsgränd 9 &nbsp;·&nbsp; ⏰ 30/5 kl 15
            </div>
          )}
          <button
            onClick={() => { setSubmitted(false); setForm({ name: "", email: "", attending: null, plusOne: false, plusOneName: "", costume: "", message: "" }); }}
            style={{ ...styles.submitBtn, marginTop: 24, fontSize: 13 }}
          >
            ← Tillbaka
          </button>
        </div>
      </div>
    );
  }

  if (adminMode) {
    return (
      <div style={styles.page}>
        <div style={styles.sunburst} />
        <div style={{ ...styles.adminCard, marginTop: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "'Alfa Slab One', serif", color: COLORS.mustard, margin: 0, letterSpacing: 2 }}>ADMIN — GÄSTLISTA</h2>
            <button onClick={() => setAdminMode(false)} style={{ background: "transparent", border: `1px solid ${COLORS.mustard}55`, color: COLORS.mustard, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12 }}>Stäng</button>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            {[
              { label: "Kommer", count: attending.length, color: COLORS.olive },
              { label: "Gäster totalt", count: totalGuests, color: COLORS.teal },
              { label: "Kan ej", count: notAttending.length, color: "#CC4444" },
            ].map(s => (
              <div key={s.label} style={{ flex: 1, background: `${s.color}22`, border: `1px solid ${s.color}55`, borderRadius: 10, padding: "10px", textAlign: "center" }}>
                <div style={{ fontSize: 24, fontFamily: "'Alfa Slab One', serif", color: s.color }}>{s.count}</div>
                <div style={{ fontSize: 10, color: COLORS.parchment, letterSpacing: 1, textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
          {rsvps.length === 0 ? (
            <p style={{ color: "#888", textAlign: "center", fontStyle: "italic" }}>Inga svar ännu...</p>
          ) : (
            rsvps.map((r, i) => (
              <div key={i} style={{ borderBottom: "1px solid #ffffff15", padding: "12px 0", display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ fontSize: 20 }}>{r.attending === "yes" ? "✅" : "❌"}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: COLORS.parchment, fontSize: 15 }}>{r.name}</div>
                  {r.plusOne && <div style={{ color: COLORS.mustard, fontSize: 12 }}>+1: {r.plusOneName || "–"}</div>}
                  {r.email && <div style={{ color: "#888", fontSize: 11 }}>📧 {r.email}</div>}
                  {r.costume && <div style={{ color: COLORS.poolBlue, fontSize: 11 }}>🪩 {r.costume}</div>}
                  {r.message && <div style={{ color: "#aaa", fontSize: 11, fontStyle: "italic" }}>"{r.message}"</div>}
                  <div style={{ color: "#555", fontSize: 10 }}>{new Date(r.timestamp).toLocaleString("sv-SE")}</div>
                </div>
                <button onClick={() => deleteRsvp(i)} style={{ background: "transparent", border: "none", color: "#666", cursor: "pointer", fontSize: 16 }}>×</button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.sunburst} />

      {/* Header */}
      <div style={styles.header} onClick={handleHeaderClick}>
        <p style={styles.subtitle}>Du är inbjuden till</p>
        <h1 style={styles.title}>Housewarming</h1>
        <h1 style={styles.titleSub}>Party 🌅</h1>
        <span style={styles.tagline}>🧢 Glöm inte peruken eller hatten!</span>
      </div>

      {/* Details bar */}
      <div style={{ width: "100%", maxWidth: 480, padding: "0 16px", boxSizing: "border-box", zIndex: 2 }}>
        <div style={styles.detailsBar}>
          <div style={styles.detailRow}><span style={styles.detailIcon}>📅</span> 30 maj kl 15:00 — till sent</div>
          <div style={styles.detailRow}><span style={styles.detailIcon}>📍</span> Nackanäsgränd 9</div>
          <div style={styles.detailRow}><span style={styles.detailIcon}>🌮</span> Taco & Burger · Pool · DJ</div>
          <div style={styles.detailRow}><span style={styles.detailIcon}>🚫</span> Barnfritt</div>
          <div style={styles.weatherNote}>
            ⛅ Festen är väderberoende. Vid dåligt väder kan datum skjutas fram — uppge gärna kontaktuppgifter så hör vi av oss!
          </div>
        </div>
      </div>

      {/* Form card */}
      <div style={{ width: "100%", maxWidth: 480, padding: "16px 16px 0", boxSizing: "border-box", zIndex: 2 }}>
        <div style={styles.card}>
          <div style={styles.cardPattern} />
          <h2 style={{ fontFamily: "'Pacifico', cursive", color: COLORS.warmOrange, fontSize: 26, margin: "0 0 24px", textAlign: "center" }}>
            OSA — Anmäl dig här
          </h2>

          {/* Name */}
          <div style={{ marginBottom: 16 }}>
            <label style={styles.label}>Ditt namn *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Förnamn Efternamn"
              style={styles.input}
              onFocus={e => e.target.style.borderColor = COLORS.warmOrange}
              onBlur={e => e.target.style.borderColor = COLORS.mustard + "66"}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: 20 }}>
            <label style={styles.label}>E-post eller telefon (för väderuppdatering)</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="din@email.se eller 07X-XXX XX XX"
              style={styles.input}
              onFocus={e => e.target.style.borderColor = COLORS.warmOrange}
              onBlur={e => e.target.style.borderColor = COLORS.mustard + "66"}
            />
          </div>

          {/* Attending */}
          <div style={{ marginBottom: 20 }}>
            <label style={styles.label}>Kommer du? *</label>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                style={styles.attendingBtn(form.attending === "yes", true)}
                onClick={() => setForm(f => ({ ...f, attending: "yes" }))}
              >
                ✓ Ja, jag kommer!
              </button>
              <button
                style={styles.attendingBtn(form.attending === "no", false)}
                onClick={() => setForm(f => ({ ...f, attending: "no" }))}
              >
                ✗ Kan tyvärr inte
              </button>
            </div>
          </div>

          {form.attending === "yes" && (
            <>
              <div style={styles.divider} />

              {/* +1 */}
              <div style={{ marginBottom: 16 }}>
                <label style={styles.label}>Tar du med någon? (+1)</label>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: form.plusOne ? 10 : 0 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: COLORS.brown, fontWeight: 600 }}>
                    <input
                      type="checkbox"
                      name="plusOne"
                      checked={form.plusOne}
                      onChange={handleChange}
                      style={{ width: 18, height: 18, accentColor: COLORS.warmOrange }}
                    />
                    Ja, jag tar med +1
                  </label>
                </div>
                {form.plusOne && (
                  <input
                    name="plusOneName"
                    value={form.plusOneName}
                    onChange={handleChange}
                    placeholder="Din +1:s namn"
                    style={styles.input}
                    onFocus={e => e.target.style.borderColor = COLORS.warmOrange}
                    onBlur={e => e.target.style.borderColor = COLORS.mustard + "66"}
                  />
                )}
              </div>

              {/* Costume */}
              <div style={{ marginBottom: 16 }}>
                <label style={styles.label}>🎭 Peruk eller hatt? (frivilligt)</label>
                <input
                  name="costume"
                  value={form.costume}
                  onChange={handleChange}
                  placeholder="T.ex. afro-peruk, cowboyhatt, discowig..."
                  style={styles.input}
                  onFocus={e => e.target.style.borderColor = COLORS.warmOrange}
                  onBlur={e => e.target.style.borderColor = COLORS.mustard + "66"}
                />
              </div>

              {/* Message */}
              <div style={{ marginBottom: 20 }}>
                <label style={styles.label}>Hälsning (frivilligt)</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Något du vill säga..."
                  rows={3}
                  style={{ ...styles.input, resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = COLORS.warmOrange}
                  onBlur={e => e.target.style.borderColor = COLORS.mustard + "66"}
                />
              </div>
            </>
          )}

          <button
            style={{
              ...styles.submitBtn,
              opacity: (!form.name || form.attending === null) ? 0.5 : 1,
              cursor: (!form.name || form.attending === null) ? "not-allowed" : "pointer",
            }}
            onClick={handleSubmit}
            disabled={!form.name || form.attending === null || loading}
          >
            {loading ? "Skickar..." : form.attending === "no" ? "Skicka svar" : "🎉 Anmäl mig!"}
          </button>

          <p style={{ textAlign: "center", fontSize: 11, color: COLORS.darkOlive, marginTop: 12, opacity: 0.7 }}>
            OSA senast 23 maj
          </p>
        </div>
      </div>

      {/* Admin login modal */}
      {showAdminLogin && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ background: "#1A1208", borderRadius: 16, padding: 28, width: 280, border: `1px solid ${COLORS.mustard}44` }}>
            <h3 style={{ color: COLORS.mustard, fontFamily: "'Alfa Slab One', serif", margin: "0 0 16px", letterSpacing: 2 }}>ADMIN</h3>
            <input
              type="password"
              value={adminPass}
              onChange={e => setAdminPass(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleAdminLogin()}
              placeholder="Lösenord"
              style={{ ...styles.input, background: "#2A1E10", color: COLORS.parchment, borderColor: COLORS.mustard + "44", marginBottom: 8 }}
            />
            {adminError && <p style={{ color: "#CC4444", fontSize: 12, margin: "0 0 8px" }}>Fel lösenord</p>}
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button onClick={handleAdminLogin} style={{ ...styles.submitBtn, flex: 1, fontSize: 13, padding: "10px" }}>Logga in</button>
              <button onClick={() => { setShowAdminLogin(false); setAdminPass(""); }} style={{ flex: 1, padding: "10px", background: "transparent", border: `1px solid ${COLORS.mustard}44`, color: COLORS.mustard, borderRadius: 10, cursor: "pointer", fontSize: 13 }}>Avbryt</button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: 24, zIndex: 2, color: `${COLORS.mustard}88`, fontSize: 12, letterSpacing: 2 }}>
        NACKANÄSGRÄND 9 · BARNFRITT · POOL · DJ
      </div>
    </div>
  );
}

import { useState, useMemo, useEffect } from "react";

const MONTHS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const SUBJECTS = ["Français","Maths","Histoire-Géo","Anglais","SVT","Physique-Chimie","Technologie","EPS","Arts plastiques","Musique","Autre"];

function StarBurst({ positive }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 28, height: 28, borderRadius: "50%",
      background: positive ? "#4ade80" : "#f87171",
      color: "white", fontWeight: 900, fontSize: 16,
      boxShadow: positive ? "0 0 8px #4ade8088" : "0 0 8px #f8717188",
      flexShrink: 0
    }}>
      {positive ? "+" : "−"}
    </span>
  );
}

function ContractRules() {
  return (
    <div style={{
      background: "linear-gradient(135deg, #fff7ed, #fef9c3)",
      border: "2.5px dashed #fbbf24",
      borderRadius: 20,
      padding: "16px 20px",
      marginBottom: 24,
      fontFamily: "'Fredoka One', cursive",
    }}>
      <div style={{ fontSize: 20, marginBottom: 10, color: "#92400e" }}>📜 Le Contrat de Chiara</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#dcfce7", borderRadius: 12, padding: "8px 14px" }}>
          <span style={{ fontSize: 20 }}>🌟</span>
          <span style={{ color: "#166534", fontSize: 14 }}>Note <b>au-dessus</b> de la moyenne → <b style={{ color: "#16a34a" }}>+1 €</b></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fee2e2", borderRadius: 12, padding: "8px 14px" }}>
          <span style={{ fontSize: 20 }}>📉</span>
          <span style={{ color: "#991b1b", fontSize: 14 }}>Note <b>en-dessous</b> de la moyenne → <b style={{ color: "#dc2626" }}>−1 €</b></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#ede9fe", borderRadius: 12, padding: "8px 14px" }}>
          <span style={{ fontSize: 20 }}>🏆</span>
          <span style={{ color: "#4c1d95", fontSize: 14 }}>Moyenne mensuelle <b>supérieure</b> à la classe → <b style={{ color: "#7c3aed" }}>+5 €</b></span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [grades, setGrades] = useState(() => {
    try {
      const saved = localStorage.getItem('chiara-grades');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [form, setForm] = useState({ subject: "Maths", myGrade: "", classAvg: "", month: new Date().getMonth() });
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("tracker"); // "tracker" | "rules"

  useEffect(() => {
    try { localStorage.setItem('chiara-grades', JSON.stringify(grades)); } catch {}
  }, [grades]);

  const monthGrades = useMemo(() => grades.filter(g => g.month === selectedMonth), [grades, selectedMonth]);
  const gradeEarnings = useMemo(() => monthGrades.reduce((sum, g) => sum + g.delta, 0), [monthGrades]);
  const myMonthAvg = useMemo(() => monthGrades.length ? monthGrades.reduce((s, g) => s + g.myGrade, 0) / monthGrades.length : null, [monthGrades]);
  const classMonthAvg = useMemo(() => monthGrades.length ? monthGrades.reduce((s, g) => s + g.classAvg, 0) / monthGrades.length : null, [monthGrades]);
  const bonusEarned = myMonthAvg !== null && classMonthAvg !== null && myMonthAvg > classMonthAvg;
  const monthTotal = gradeEarnings + (bonusEarned ? 5 : 0);

  const allTimeTotal = useMemo(() => {
    const byMonth = {};
    grades.forEach(g => { if (!byMonth[g.month]) byMonth[g.month] = []; byMonth[g.month].push(g); });
    let total = 0;
    Object.entries(byMonth).forEach(([, gs]) => {
      total += gs.reduce((s, g) => s + g.delta, 0);
      const myAvg = gs.reduce((s, g) => s + g.myGrade, 0) / gs.length;
      const cAvg = gs.reduce((s, g) => s + g.classAvg, 0) / gs.length;
      if (myAvg > cAvg) total += 5;
    });
    return total;
  }, [grades]);

  function handleAdd() {
    const my = parseFloat(form.myGrade);
    const cl = parseFloat(form.classAvg);
    if (isNaN(my) || isNaN(cl) || my < 0 || my > 20 || cl < 0 || cl > 20) {
      setError("Saisis des notes valides entre 0 et 20 !");
      return;
    }
    setError("");
    const delta = my > cl ? 1 : my < cl ? -1 : 0;
    setGrades(prev => [...prev, { id: Date.now(), subject: form.subject, myGrade: my, classAvg: cl, delta, month: parseInt(form.month) }]);
    setForm(f => ({ ...f, myGrade: "", classAvg: "" }));
    setShowForm(false);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #e0f2fe 0%, #fce7f3 50%, #fef9c3 100%)",
      fontFamily: "'Nunito', sans-serif",
      paddingBottom: 80,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #6366f1, #ec4899)",
        padding: "env(safe-area-inset-top, 16px) 24px 28px",
        paddingTop: `max(env(safe-area-inset-top), 16px)`,
        textAlign: "center", color: "white",
      }}>
        <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 26, letterSpacing: 1 }}>🎒 Contrat Scolaire</div>
        <div style={{ fontSize: 14, opacity: 0.9, marginTop: 2 }}>Chiara · 6ème</div>
      </div>

      <div style={{ maxWidth: 500, margin: "0 auto", padding: "20px 16px 0" }}>

        {/* Cagnotte */}
        <div style={{
          background: "white", borderRadius: 24, padding: "18px 22px", marginBottom: 18,
          boxShadow: "0 4px 24px #6366f122",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ color: "#6b7280", fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Cagnotte totale</div>
            <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 38, color: allTimeTotal >= 0 ? "#16a34a" : "#dc2626", lineHeight: 1.1 }}>
              {allTimeTotal >= 0 ? "+" : ""}{allTimeTotal.toFixed(2)} €
            </div>
          </div>
          <div style={{ fontSize: 48 }}>{allTimeTotal >= 0 ? "🤑" : "😅"}</div>
        </div>

        {/* Month selector */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 16, scrollbarWidth: "none" }}>
          {MONTHS.map((m, i) => (
            <button key={i} onClick={() => setSelectedMonth(i)} style={{
              flexShrink: 0, padding: "7px 14px", borderRadius: 999, border: "none", cursor: "pointer",
              fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
              background: selectedMonth === i ? "linear-gradient(90deg, #6366f1, #ec4899)" : "#f1f5f9",
              color: selectedMonth === i ? "white" : "#475569",
              boxShadow: selectedMonth === i ? "0 2px 12px #6366f144" : "none",
            }}>{m}</button>
          ))}
        </div>

        {/* Month stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[
            { label: "Contrôles", value: monthGrades.length, icon: "📝", color: "#3b82f6" },
            { label: "Gains", value: (gradeEarnings >= 0 ? "+" : "") + gradeEarnings + " €", icon: "💰", color: gradeEarnings >= 0 ? "#16a34a" : "#dc2626" },
            { label: "Bonus", value: bonusEarned ? "+5 €" : monthGrades.length ? "Non" : "—", icon: "🏆", color: bonusEarned ? "#7c3aed" : "#9ca3af" },
          ].map((s, i) => (
            <div key={i} style={{ background: "white", borderRadius: 16, padding: "12px 10px", textAlign: "center", boxShadow: "0 2px 10px #0001" }}>
              <div style={{ fontSize: 22 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 18, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Month total */}
        {monthGrades.length > 0 && (
          <div style={{
            background: monthTotal >= 0 ? "linear-gradient(90deg,#dcfce7,#bbf7d0)" : "linear-gradient(90deg,#fee2e2,#fecaca)",
            borderRadius: 14, padding: "12px 18px", marginBottom: 16,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            border: `2px solid ${monthTotal >= 0 ? "#4ade80" : "#f87171"}`,
          }}>
            <span style={{ fontWeight: 800, color: monthTotal >= 0 ? "#166534" : "#991b1b", fontSize: 15 }}>
              Total {MONTHS[selectedMonth]}
            </span>
            <span style={{ fontFamily: "'Fredoka One', cursive", fontSize: 26, color: monthTotal >= 0 ? "#16a34a" : "#dc2626" }}>
              {monthTotal >= 0 ? "+" : ""}{monthTotal.toFixed(2)} €
            </span>
          </div>
        )}

        {/* Moyennes */}
        {myMonthAvg !== null && (
          <div style={{ background: "white", borderRadius: 14, padding: "12px 18px", marginBottom: 16, boxShadow: "0 2px 10px #0001", fontSize: 13 }}>
            <div style={{ fontWeight: 800, marginBottom: 6, color: "#6366f1" }}>📊 Moyennes du mois</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Ma moyenne : <b style={{ color: "#6366f1" }}>{myMonthAvg.toFixed(2)}/20</b></span>
              <span>Classe : <b style={{ color: "#ec4899" }}>{classMonthAvg.toFixed(2)}/20</b></span>
            </div>
            <div style={{ marginTop: 6, fontWeight: 700, fontSize: 13, color: bonusEarned ? "#16a34a" : "#dc2626" }}>
              {bonusEarned ? "🎉 Bonus de 5 € débloqué !" : "💪 Encore un effort pour le bonus !"}
            </div>
          </div>
        )}

        {/* Grades list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
          {monthGrades.length === 0 && (
            <div style={{ textAlign: "center", color: "#9ca3af", padding: "28px 0", fontSize: 14 }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>📚</div>
              Pas encore de contrôle pour {MONTHS[selectedMonth]}
            </div>
          )}
          {[...monthGrades].reverse().map(g => (
            <div key={g.id} style={{
              background: "white", borderRadius: 14, padding: "12px 14px",
              display: "flex", alignItems: "center", gap: 10,
              boxShadow: "0 2px 8px #0001", animation: "slideIn 0.3s ease",
            }}>
              <StarBurst positive={g.delta > 0} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#1e293b" }}>{g.subject}</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>Ma note : <b>{g.myGrade}/20</b> · Classe : <b>{g.classAvg}/20</b></div>
              </div>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 18, color: g.delta > 0 ? "#16a34a" : g.delta < 0 ? "#dc2626" : "#6b7280" }}>
                {g.delta > 0 ? "+1 €" : g.delta < 0 ? "−1 €" : "="}
              </div>
              <button onClick={() => setGrades(prev => prev.filter(x => x.id !== g.id))}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#cbd5e1", fontSize: 16, padding: 4 }}>✕</button>
            </div>
          ))}
        </div>

        {/* Add form */}
        {showForm ? (
          <div style={{ background: "white", borderRadius: 20, padding: "18px", boxShadow: "0 4px 24px #6366f122", marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14, color: "#4f46e5" }}>✏️ Ajouter un contrôle</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", display: "block", marginBottom: 4 }}>Mois</label>
                <select value={form.month} onChange={e => setForm(f => ({ ...f, month: e.target.value }))}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 12, border: "2px solid #e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700 }}>
                  {MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", display: "block", marginBottom: 4 }}>Matière</label>
                <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 12, border: "2px solid #e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700 }}>
                  {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", display: "block", marginBottom: 4 }}>Ma note /20</label>
                  <input type="number" min="0" max="20" step="0.5" value={form.myGrade}
                    onChange={e => setForm(f => ({ ...f, myGrade: e.target.value }))} placeholder="ex: 14"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 12, border: "2px solid #e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", display: "block", marginBottom: 4 }}>Moyenne classe /20</label>
                  <input type="number" min="0" max="20" step="0.5" value={form.classAvg}
                    onChange={e => setForm(f => ({ ...f, classAvg: e.target.value }))} placeholder="ex: 12"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 12, border: "2px solid #e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700, boxSizing: "border-box" }} />
                </div>
              </div>
              {error && <div style={{ color: "#dc2626", fontSize: 13, fontWeight: 700 }}>⚠️ {error}</div>}
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={handleAdd} style={{
                  flex: 1, padding: "13px", background: "linear-gradient(90deg,#6366f1,#ec4899)",
                  color: "white", border: "none", borderRadius: 14, fontFamily: "'Fredoka One', cursive",
                  fontSize: 16, cursor: "pointer",
                }}>Valider ✓</button>
                <button onClick={() => { setShowForm(false); setError(""); }} style={{
                  padding: "13px 16px", background: "#f1f5f9", color: "#475569",
                  border: "none", borderRadius: 14, fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer",
                }}>Annuler</button>
              </div>
            </div>
          </div>
        ) : (
          <button onClick={() => { setShowForm(true); setForm(f => ({ ...f, month: selectedMonth })); }} style={{
            width: "100%", padding: "15px",
            background: justAdded ? "linear-gradient(90deg,#4ade80,#22d3ee)" : "linear-gradient(90deg,#6366f1,#ec4899)",
            color: "white", border: "none", borderRadius: 16,
            fontFamily: "'Fredoka One', cursive", fontSize: 18,
            cursor: "pointer", boxShadow: "0 4px 20px #6366f155",
          }}>
            {justAdded ? "✅ Ajouté !" : "+ Ajouter un contrôle"}
          </button>
        )}

        {/* Rules */}
        <div style={{ marginTop: 24 }}>
          <ContractRules />
        </div>
      </div>

      <style>{`
        @keyframes slideIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        * { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
        input, select { outline: none; }
      `}</style>
    </div>
  );
}

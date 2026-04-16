"use client";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ name: false, email: false, phone: false });

  async function handleSubmit() {
    const e = { name: !name, email: !email || !email.includes("@"), phone: !phone };
    setErrors(e);
    if (e.name || e.email || e.phone) return;
    await fetch("https://formspree.io/f/xdayelwe", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, phone }),
    });
    setSubmitted(true);
  }

  return (
    <main style={{ background: "#0a0a0f", minHeight: "100vh", color: "#fff", fontFamily: "sans-serif", paddingBottom: "4rem" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.25rem 1.5rem", borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}>
        <div style={{ fontSize: 16, fontWeight: 500 }}>Cxrson<span style={{ color: "#a855f7" }}>Trades</span></div>
        <button onClick={() => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" })} style={{ fontSize: 12, padding: "7px 16px", border: "1px solid rgba(168,85,247,0.4)", borderRadius: 20, color: "#a855f7", background: "transparent", cursor: "pointer" }}>Get started</button>
      </nav>

      <div style={{ textAlign: "center", padding: "3rem 1.5rem 2rem", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ display: "inline-block", background: "rgba(168,85,247,0.12)", color: "#c084fc", fontSize: 11, fontWeight: 500, padding: "5px 14px", borderRadius: 20, marginBottom: "1.25rem", letterSpacing: "0.05em", border: "1px solid rgba(168,85,247,0.25)" }}>Daytrading Mentorship</div>
        <h1 style={{ fontSize: "clamp(28px,7vw,48px)", fontWeight: 500, lineHeight: 1.15, marginBottom: "1rem" }}>Stop losing. <span style={{ color: "#a855f7" }}>Start winning.</span></h1>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: 420, margin: "0 auto 2rem" }}>I'll teach you what took me years to figure out — how to read the market, control your emotions, and trade with real consistency.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" }}>
          {[["200+", "Students"], ["90 days", "Avg. to consistency"], ["1-on-1", "Direct access"]].map(([num, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 500, color: "#a855f7" }}>{num}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 580, margin: "0 auto 3rem", padding: "0 1.25rem" }}>
        <div style={{ width: "100%", aspectRatio: "16/9", background: "#111118", borderRadius: 14, border: "1px solid rgba(168,85,247,0.15)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", border: "1.5px solid rgba(168,85,247,0.35)", background: "rgba(168,85,247,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 0, height: 0, borderTop: "10px solid transparent", borderBottom: "10px solid transparent", borderLeft: "17px solid rgba(168,85,247,0.7)", marginLeft: 4 }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.4)", marginBottom: 3 }}>Your video goes here</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>Your story · Your journey · Why you mentor</div>
          </div>
        </div>
      </div>

      <div style={{ border: "none", borderTop: "0.5px solid rgba(255,255,255,0.06)", maxWidth: 560, margin: "0 auto 2.5rem" }} />

      <div id="signup" style={{ maxWidth: 460, margin: "0 auto 3rem", padding: "0 1.25rem" }}>
        <div style={{ fontSize: 11, color: "#a855f7", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>Get started</div>
        <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 6 }}>Ready to change your life?</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.38)", lineHeight: 1.65, marginBottom: "1.5rem" }}>Drop your info and I'll reach out personally within 24 hours. We'll talk, see if it's a fit, and go from there.</div>
        <div style={{ background: "#111118", border: "0.5px solid rgba(168,85,247,0.18)", borderRadius: 14, padding: "1.5rem" }}>
          {!submitted ? (
            <div>
              {[["name", "Your name", "First and last name", name, setName, errors.name, "Please enter your name."],
                ["email", "Email address", "you@email.com", email, setEmail, errors.email, "Please enter a valid email."],
                ["phone", "Phone number", "+1 (555) 000-0000", phone, setPhone, errors.phone, "Please enter your phone number."]
              ].map(([id, label, placeholder, val, setter, err, errMsg]: any) => (
                <div key={id} style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 5 }}>{label}</label>
                  <input value={val} onChange={e => setter(e.target.value)} placeholder={placeholder} style={{ width: "100%", padding: "11px 14px", background: "#1a1a24", border: `0.5px solid ${err ? "#f87171" : "rgba(255,255,255,0.1)"}`, borderRadius: 8, fontSize: 14, color: "#fff", outline: "none", fontFamily: "sans-serif" }} />
                  {err && <div style={{ fontSize: 11, color: "#f87171", marginTop: 4 }}>{errMsg}</div>}
                </div>
              ))}
              <button onClick={handleSubmit} style={{ width: "100%", padding: 13, background: "#a855f7", color: "#fff", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: "pointer", marginTop: 4, fontFamily: "sans-serif" }}>Send my info</button>
              <div style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.18)", marginTop: 10 }}>Private. No spam, ever.</div>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
              <div style={{ width: 48, height: 48, background: "rgba(168,85,247,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 6 }}>You're on the list.</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.38)", lineHeight: 1.6 }}>I'll reach out within 24 hours. Keep an eye on your phone.</div>
            </div>
          )}
        </div>
      </div>

      <div style={{ border: "none", borderTop: "0.5px solid rgba(255,255,255,0.06)", maxWidth: 560, margin: "0 auto 2.5rem" }} />

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 1.25rem" }}>
        <div style={{ fontSize: 11, color: "#a855f7", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>Real results</div>
        <div style={{ fontSize: 22, fontWeight: 500, marginBottom: "1.25rem" }}>Traders who made the switch</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            ["JM", "I blew two accounts before this. Three months in I had my first consistently green week. Having someone tell me exactly where my thinking was wrong changed everything.", "James M.", "Futures trader · 4 months in"],
            ["KR", "I used to trade on hope. Now I trade on a plan. The live trade breakdowns were worth every dollar — no YouTube video teaches like this.", "Kezia R.", "Stocks trader · 6 months in"],
            ["DT", "Quit my 9-to-5 six months after joining. The accountability, the honesty — this is what I needed, not another course.", "David T.", "Forex trader · now full-time"],
          ].map(([initials, quote, name, tag]) => (
            <div key={name} style={{ background: "#111118", border: "0.5px solid rgba(168,85,247,0.12)", borderRadius: 12, padding: 16 }}>
              <div style={{ color: "#a855f7", fontSize: 12, marginBottom: 8 }}>★★★★★</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, marginBottom: 12 }}>{quote}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(168,85,247,0.15)", color: "#c084fc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500 }}>{initials}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{tag}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "2.5rem 1.5rem 1rem", fontSize: 11, color: "rgba(255,255,255,0.12)", lineHeight: 1.8 }}>
        Results shown are illustrative. Day trading involves risk. Past performance does not guarantee future results.<br />
        © 2026 CxrsonTrades · All rights reserved.
      </div>
    </main>
  );
}

// Ziel: Lernende sollen dieses File NICHT verstehen müssen.
// Es liefert nur Zustände: loading / ok / error.

const form = document.getElementById("form");
const sendBtn = document.getElementById("sendBtn");
const resetBtn = document.getElementById("resetBtn");
const statusBox = document.getElementById("status");

function setStatus(type, text, shake = false){
  statusBox.classList.remove("is-ok", "is-bad", "shake");
  if(type === "ok") statusBox.classList.add("is-ok");
  if(type === "bad") statusBox.classList.add("is-bad");
  if(shake) statusBox.classList.add("shake");
  statusBox.textContent = text;
}

function setLoading(on){
  sendBtn.disabled = on;
  sendBtn.classList.toggle("is-loading", on);
  sendBtn.querySelector(".btn__label").textContent = on ? "Senden…" : "Senden";
}

function validate(){
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("msg").value.trim();

  if(!name) return { ok:false, msg:"Name fehlt." };
  if(!email || !email.includes("@")) return { ok:false, msg:"E-Mail ist ungültig." };
  if(msg.length < 10) return { ok:false, msg:"Nachricht ist zu kurz (min. 10 Zeichen)." };
  return { ok:true, msg:"Sieht gut aus." };
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // 1) Sofort sichtbares Feedback
  setLoading(true);
  setStatus("", "⏳ Wird geprüft…");

  // 2) Mini-Verzögerung, damit man Loading wirklich sieht
  setTimeout(() => {
    const v = validate();

    if (!v.ok) {
      setLoading(false);
      setStatus("bad", "❌ " + v.msg, true);
      return;
    }

    // 3) „Senden…“ (Fake-Server)
    setStatus("", "⏳ Wird gesendet…");

    setTimeout(() => {
      const ok = Math.random() < 0.8;

      if (ok) {
        setStatus("ok", "✅ Gesendet. Danke!");
        form.reset();
      } else {
        setStatus("bad", "⚠️ Serverfehler. Bitte später erneut versuchen.", true);
      }

      setLoading(false);
    }, 1500);

  }, 800); // <- Unterricht: 300–500ms ist perfekt sichtbar
});

resetBtn.addEventListener("click", () => {
  form.reset();
  setStatus("", "Bereit.");
  setLoading(false);
});

// Startzustand
setStatus("", "Bereit.");
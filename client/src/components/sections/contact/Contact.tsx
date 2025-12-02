import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { usePackStore } from "@/store/packStore";

import bronze from "@/assets/bronze.png";
import gold from "@/assets/gold.png";
import diamond from "@/assets/diamond.png";

type Status = "idle" | "loading";

const FORBIDDEN_RE = /<|>|<\/?script\b|javascript:|data:text\/html/i;

const MAX_LEN = {
  name: 100,
  email: 200,
  phone: 40,
  message: 4000,
};

/* -------------------------------------------------------
   🎨 Couleurs Premium cohérentes avec Pricing
------------------------------------------------------- */
export const packStyles = {
  bronze: {
    color: "#B87333",
    bg: "#F7E9DF",
    border: "#E3C7B3",
    toastBg: "#F2DCCF",
    toastColor: "#5A341C",
    label: "Pack Essential",
    logo: bronze,
  },
  gold: {
    color: "#C9A227",
    bg: "#FBF4DA",
    border: "#E9D99A",
    toastBg: "#F7E8B8",
    toastColor: "#6A5712",
    label: "Pack Professionnel",
    logo: gold,
  },
  diamond: {
    color: "#3A6FF2",
    bg: "#E8EFFF",
    border: "#BFD1FF",
    toastBg: "#DCE8FF",
    toastColor: "#113A99",
    label: "Pack Premium",
    logo: diamond,
  },
} as const;

/* -------------------------------------------------------
   🔒 Type Guard pour corriger TS7053
------------------------------------------------------- */
function isPackId(x: any): x is keyof typeof packStyles {
  return x === "bronze" || x === "gold" || x === "diamond";
}

function hasForbidden(input: string) {
  return FORBIDDEN_RE.test(input);
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isPhone(v: string) {
  if (!v) return true;
  return /^[+()\d\s.-]{6,}$/.test(v);
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const formStartRef = useRef<number>(Date.now());

  const selectedPack = usePackStore((s) => s.selectedPack);
  const clearPack = usePackStore((s) => s.clearPack);

  const WEB3_KEY =
    import.meta.env.VITE_WEB3FORMS_KEY ||
    "d9e96b34-62fe-4412-9a2b-1a51713496ae";

  useEffect(() => {
    formStartRef.current = Date.now();
  }, []);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (status === "loading") return;

      const tookMs = Date.now() - formStartRef.current;
      const form = e.currentTarget;
      const data = new FormData(form);

      if (data.get("botcheck")) return toast.error("Vérification anti-bot.");
      if ((data.get("hp_email") as string) || (data.get("hp_company") as string))
        return toast.error("Vérification anti-bot.");
      if (tookMs < 3000) return toast.error("Soumission trop rapide.");

      const name = (data.get("name") as string)?.trim() || "";
      const email = (data.get("email") as string)?.trim() || "";
      const phone = (data.get("phone") as string)?.trim() || "";
      const service =
        selectedPack && isPackId(selectedPack)
          ? packStyles[selectedPack].label
          : (data.get("service") as string)?.trim() || "";
      const message = (data.get("message") as string)?.trim() || "";

      if ([name, email, phone, message, service].some(hasForbidden))
        return toast.error("Caractères interdits.");

      if (!isEmail(email)) return toast.error("Email invalide.");
      if (!isPhone(phone)) return toast.error("Téléphone invalide.");
      if (!name || !message) return toast.error("Champs obligatoires manquants.");

      data.set("service", service);

      setStatus("loading");
      const sending = toast.loading("Envoi…");

      data.set("access_key", WEB3_KEY);
      data.set("from_name", "Nexto Digital – Formulaire");
      data.set("subject", "Nouvelle demande de contact");
      data.set("replyto", email);

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        const json = await res.json();

        if (json.success) {
          form.reset();
          clearPack();
          formStartRef.current = Date.now();

          toast.success("Message envoyé !");

          /* -------------------------------------------------------
             ⬆️ Scroll Top + suppression de l’ancre (#services / #pricing)
          ------------------------------------------------------- */
          window.history.replaceState(null, "", window.location.pathname);

          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 150);
        } else {
          toast.error(json.message || "Erreur.");
        }
      } catch {
        toast.error("Connexion impossible.");
      } finally {
        toast.dismiss(sending);
        setStatus("idle");
      }
    },
    [status, WEB3_KEY, selectedPack]
  );

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        
        {/* -------------------------------------------------------
           🟦 Bannière Pack sélectionné — Couleurs Premium
        ------------------------------------------------------- */}
        {selectedPack && isPackId(selectedPack) && (
          <div
            className="selected-pack"
            style={{
              background: packStyles[selectedPack].bg,
              border: `1px solid ${packStyles[selectedPack].border}`,
              padding: "14px 18px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "20px",
            }}
          >
            <img
              src={packStyles[selectedPack].logo}
              width={36}
              height={36}
              style={{ borderRadius: 8 }}
            />

            <strong style={{ color: packStyles[selectedPack].color }}>
              Pack choisi : {packStyles[selectedPack].label}
            </strong>

            <button
              onClick={() => {
                clearPack();
                toast.success("Pack supprimé");
              }}
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                fontSize: 20,
                color: packStyles[selectedPack].color,
              }}
            >
              ✕
            </button>
          </div>
        )}

        <header className="section__head">
          <h2 className="section__title">Contact</h2>
          <p className="section__subtitle contact__meta">
            <span className="contact__badge" aria-hidden="true">📞</span>
            Réponse sous 24h ouvrées
          </p>
        </header>

        <form className="form card" onSubmit={onSubmit} noValidate>
          <div className="form__row">
            <div className="form__field">
              <label>Nom</label>
              <input name="name" type="text" required />
            </div>

            <div className="form__field">
              <label>Email</label>
              <input name="email" type="email" required />
            </div>
          </div>

          <div className="form__row">
            <div className="form__field">
              <label>Téléphone</label>
              <input name="phone" type="tel" />
            </div>

            {!selectedPack && (
              <div className="form__field">
                <label>Service</label>
                <select name="service">
                  <option>Site vitrine</option>
                  <option>App React</option>
                  <option>Design system</option>
                  <option>SEO technique</option>
                </select>
              </div>
            )}
          </div>

          <div className="form__field">
            <label>Message</label>
            <textarea name="message" required />
          </div>

          <button
            className={`btn btn--primary btn--md ${
              status === "loading" ? "is-loading" : ""
            }`}
            type="submit"
          >
            {status === "loading" ? "Envoi…" : "Envoyer"}
          </button>
        </form>

        <aside className="contact__info">
          <ul className="list">
            <li><strong>Email :</strong> contact@nexto.digital</li>
            <li><strong>Horaires :</strong> Lun–Ven, 9h–18h</li>
            <li><strong>Basés à :</strong> Remote (FR/ES)</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

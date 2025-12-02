import {
  motion,
  useReducedMotion,
  cubicBezier,
  type Variants,
} from "framer-motion";

import { usePackStore } from "@/store/packStore";
import toast from "react-hot-toast";

import bronze from "@/assets/bronze.png";
import gold from "@/assets/gold.png";
import diamond from "@/assets/diamond.png";

// 🎨 Palette premium harmonisée
const packStyles = {
  bronze: {
    color: "#B87333",
    button: "#A4632A",
    bg: "#F7E9DF",
    border: "#E3C7B3",
    toastBg: "#F2DCCF",
    toastColor: "#5A341C",
  },
  gold: {
    color: "#C5A44E",
    button: "#B18F3D",
    bg: "#F6F0DC",
    border: "#E2D6B3",
    toastBg: "#F3E8C8",
    toastColor: "#5C4B1D",
  },
  diamond: {
    color: "#3A6FF2",
    button: "#2D58C4",
    bg: "#E7EEFF",
    border: "#C3D3FF",
    toastBg: "#D9E5FF",
    toastColor: "#113580",
  },
} as const;

type PackId = keyof typeof packStyles;

const packs: {
  id: PackId;
  title: string;
  price: string;
  highlight: boolean;
  badge: string | null;
  description: string;
  features: string[];
  logo: string;
  cta: string;
}[] = [
  {
    id: "bronze",
    title: "Essential",
    price: "490€",
    highlight: false,
    badge: null,
    description: "Un site vitrine simple, rapide, idéal pour démarrer.",
    features: [
      "1 à 3 pages",
      "Interface moderne, optimisée mobile & desktop",
      "SEO de base",
      "Formulaire de contact",
      "Mise en ligne comprise",
    ],
    logo: bronze,
    cta: "Commander",
  },
  {
    id: "gold",
    title: "Professionnel",
    price: "990€",
    highlight: true,
    badge: "Meilleur choix",
    description:
      "Notre offre la plus équilibrée : design sur-mesure, SEO propre, animations légères.",
    features: [
      "4 à 6 pages",
      "Design personnalisé",
      "Animations & micro-interactions",
      "SEO structurel",
      "Google Analytics",
      "30 jours de support",
    ],
    logo: gold,
    cta: "Commander",
  },
  {
    id: "diamond",
    title: "Premium",
    price: "Sur devis",
    highlight: false,
    badge: null,
    description:
      "Pour les projets complexes : plateforme, e-commerce, portail, app.",
    features: [
      "Nombre de pages illimité",
      "Fonctionnalités avancées",
      "Architecture sur mesure",
      "Animations complexes",
      "Accompagnement dédié",
    ],
    logo: diamond,
    cta: "Contacter",
  },
];

export default function Pricing() {
  const reduce = useReducedMotion();
  const springy = cubicBezier(0.22, 1, 0.36, 1);

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      rotateX: reduce ? 0 : -90,
      y: reduce ? 0 : 40,
      transformOrigin: "top center",
    },
    show: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: { duration: 0.75, ease: springy },
    },
  };

  const logoVariants: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -40 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: springy, delay: 0.15 },
    },
  };

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18 } },
  };

  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">Tarifs</h2>
          <p className="section__subtitle">
            Des offres claires, pensées pour tous les besoins.
          </p>
        </header>

        <motion.div
          className="pricing__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          {packs.map((pack) => (
            <motion.div
              key={pack.id}
              className={`pack card ${pack.highlight ? "pack--highlight" : ""}`}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.35, ease: springy }}
              style={{
                borderColor: pack.highlight
                  ? packStyles[pack.id].color
                  : undefined,
              }}
            >
              {pack.badge && (
                <div
                  className="pack__badge"
                  style={{ background: packStyles[pack.id].bg }}
                >
                  {pack.badge}
                </div>
              )}

              <motion.img
                variants={logoVariants}
                src={pack.logo}
                alt=""
                className="pack__logo"
                width={60}
                height={60}
              />

              <h3 className="pack__title">{pack.title}</h3>
              <p className="pack__price">{pack.price}</p>
              <p className="pack__desc">{pack.description}</p>

              <ul className="pack__features">
                {pack.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <button
                className="btn btn--md pack__cta"
                style={{
                  background: packStyles[pack.id].button,
                  borderColor: packStyles[pack.id].button,
                  color: "#fff",
                }}
                onClick={() => {
                  usePackStore.getState().setSelectedPack(pack.id);

                  toast.success(`Pack ${pack.title} sélectionné`, {
                    style: {
                      background: packStyles[pack.id].toastBg,
                      color: packStyles[pack.id].toastColor,
                    },
                    iconTheme: {
                      primary: packStyles[pack.id].toastColor,
                      secondary: packStyles[pack.id].toastBg,
                    },
                  });

                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {pack.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

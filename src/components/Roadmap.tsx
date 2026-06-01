import { JSX } from 'react';
import breadBg from '../assets/images/PAINS/NOIR/SVG/PAINS_DEBOUT_NOIR.svg';

const IconBread = (): JSX.Element => (
  <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 11a8 8 0 0 1 16 0c0 4-4 9-8 9s-8-5-8-9Z"/>
    <path d="M12 2v9"/>
    <path d="M7 6l5 5"/>
    <path d="M17 6l-5 5"/>
  </svg>
);

const IconFire = (): JSX.Element => (
  <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </svg>
);

const IconHop = (): JSX.Element => (
  <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
);

const IconBottle = (): JSX.Element => (
  <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 2v5.5a2.5 2.5 0 0 0 .73 1.77l2.54 2.54A2.5 2.5 0 0 1 14 13.58V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-6.42a2.5 2.5 0 0 1 .73-1.77l2.54-2.54A2.5 2.5 0 0 0 10 7.5V2"/>
    <path d="M8.5 2h7"/>
    <path d="M6 16h12"/>
  </svg>
);

interface Step {
  num: string;
  icon: JSX.Element;
  title: string;
  desc: string;
}

const Roadmap: React.FC = () => {
  const steps: Step[] = [
    { num: "01", icon: <IconBread />, title: "Collecte du pain", desc: "Récupération des invendus de pain auprès de nos boulangers partenaires d'Île-de-France." },
    { num: "02", icon: <IconFire />, title: "Transformation", desc: "Le pain est trié, broyé et torréfié avec soin pour remplacer jusqu'à un tiers du malt." },
    { num: "03", icon: <IconHop />, title: "Brassage", desc: "Brassage artisanal avec un houblonnage précis pour des arômes uniques." },
    { num: "04", icon: <IconBottle />, title: "Dégustation", desc: "La mise en bouteille. Résultat : une bière rafraîchissante, authentique et engagée !" },
  ];

  return (
    <section id="roadmap" className="rv rm-winding-section">
      {/* Pains décoratifs en arrière-plan (colorisés en orange pour mieux matcher la charte) */}
      <div className="rm-bg-breads" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', width: '450px', height: '450px', top: '5%', left: '-5%', opacity: 0.08, transform: 'rotate(15deg)', backgroundColor: 'var(--orange)', WebkitMask: `url(${breadBg}) center / contain no-repeat`, mask: `url(${breadBg}) center / contain no-repeat` }} />
        <div style={{ position: 'absolute', width: '600px', height: '600px', bottom: '-5%', right: '-5%', opacity: 0.06, transform: 'rotate(-10deg)', backgroundColor: 'var(--orange)', WebkitMask: `url(${breadBg}) center / contain no-repeat`, mask: `url(${breadBg}) center / contain no-repeat` }} />
      </div>

      <div className="rm-intro rm-winding-intro">
        <p className="s-eye">Notre démarche</p>
        <h2 className="s-tit">De la boulangerie à la bouteille</h2>
        <p className="s-sub">Quatre étapes simples pour transformer un produit du quotidien en une boisson d'exception.</p>
      </div>

      <div className="rm-winding-container">
      <div className="rm-winding-svg-wrapper">
        <svg className="rm-winding-svg" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="beerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b63b00" />
              <stop offset="30%" stopColor="#e57600" />
              <stop offset="70%" stopColor="#f5b300" />
              <stop offset="90%" stopColor="#ffda66" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          {/* Solid black offset drop shadow */}
          <path
            d="M 0,155 C 50,155 50,55 125,55 C 250,55 250,255 375,255 C 500,255 500,55 625,55 C 750,55 750,255 875,255 C 950,255 950,155 1000,155"
            fill="none"
            stroke="var(--noir)"
            strokeWidth="36"
            strokeLinecap="round"
          />
          {/* Black outline for the main path */}
          <path
            d="M 0,145 C 50,145 50,45 125,45 C 250,45 250,245 375,245 C 500,245 500,45 625,45 C 750,45 750,245 875,245 C 950,245 950,145 1000,145"
            fill="none"
            stroke="var(--noir)"
            strokeWidth="36"
            strokeLinecap="round"
          />
          {/* The vibrant amber beer path on top */}
          <path
            d="M 0,145 C 50,145 50,45 125,45 C 250,45 250,245 375,245 C 500,245 500,45 625,45 C 750,45 750,245 875,245 C 950,245 950,145 1000,145"
            fill="none"
            stroke="url(#beerGradient)"
            strokeWidth="28"
            strokeLinecap="round"
          />

          {/* SVG Animated Flowing Bubbles (Small, Fast) */}
          <path
            d="M 0,145 C 50,145 50,45 125,45 C 250,45 250,245 375,245 C 500,245 500,45 625,45 C 750,45 750,245 875,245 C 950,245 950,145 1000,145"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeDasharray="0 40"
            strokeLinecap="round"
            opacity="0.8"
          >
            <animate attributeName="stroke-dashoffset" from="0" to="-400" dur="8s" repeatCount="indefinite" />
          </path>

          {/* SVG Animated Flowing Bubbles (Large, Slow, Offset) */}
          <path
            d="M 0,145 C 50,145 50,45 125,45 C 250,45 250,245 375,245 C 500,245 500,45 625,45 C 750,45 750,245 875,245 C 950,245 950,145 1000,145"
            fill="none"
            stroke="#fff"
            strokeWidth="10"
            strokeDasharray="0 80"
            strokeLinecap="round"
            opacity="0.5"
            transform="translate(0, -6)"
          >
            <animate attributeName="stroke-dashoffset" from="0" to="-800" dur="14s" repeatCount="indefinite" />
          </path>

          {/* Foam spilling at the end */}
          <path
            d="M 980,130 C 970,110 990,90 1010,110 C 1030,90 1050,110 1040,130 C 1060,140 1050,170 1030,160 C 1020,180 990,180 980,160 C 960,160 960,140 980,130 Z"
            fill="#fff"
            stroke="var(--noir)"
            strokeWidth="6"
          />
        </svg>
      </div>

        {/* The 4 Steps laid over the path */}
        <div className="rm-winding-nodes">
          {steps.map((step: Step, idx: number) => {
            const positionClass = idx % 2 === 0 ? "node-up" : "node-down";
            return (
              <div key={idx} className={`rm-winding-node ${positionClass}`}>
                <div className="rm-winding-content">
                  <div className="rm-winding-label">Étape {step.num}</div>
                  <h3 className="rm-winding-title">{step.title}</h3>
                  <p className="rm-winding-desc">{step.desc}</p>
                </div>
                <div className="rm-winding-pin">
                  <div className="rm-winding-pin-inner">{step.icon}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;

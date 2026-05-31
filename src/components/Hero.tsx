import { useState, useEffect, CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import blondeImg from '../assets/images/BOUTEILLES/BLONDE/_LAMIE_BLONDE.png';
import blancheImg from '../assets/images/BOUTEILLES/BLANCHE/_LAMIE_BLANCHE.png';
import ipaImg from '../assets/images/BOUTEILLES/IPA/_LAMIE_IPA.png';

// Logos
import logoOrange from '../assets/images/LOGOS/LOGO_LAMIE_SIGNATURE/COULEURS/ORANGE/LOGO_LAMIE_SIGNAT_ORANGE.svg';
import logoRose from '../assets/images/LOGOS/LOGO_LAMIE_SIGNATURE/COULEURS/ROSE/LOGO_LAMIE_SIGNAT_ROSE.svg';
import logoJaune from '../assets/images/LOGOS/LOGO_LAMIE_SIGNATURE/COULEURS/JAUNE/LOGO_LAMIE_SIGNAT_JAUNE.svg';

// Mascots Orange (Blanche)
import m1Orange from '../assets/images/ARTISAN/COULEURS/ORANGE/SVG/ARTISAN-01_ORANGE.svg';
import m2Orange from '../assets/images/ARTISAN/COULEURS/ORANGE/SVG/ARTISAN-02_ORANGE.svg';
import m3Orange from '../assets/images/ARTISAN/COULEURS/ORANGE/SVG/ARTISAN-03_ORANGE.svg';

// Mascots Rose (Blonde)
import m1Rose from '../assets/images/ARTISAN/COULEURS/ROSE/SVG/ARTISAN-01_ROSE.svg';
import m2Rose from '../assets/images/ARTISAN/COULEURS/ROSE/SVG/ARTISAN-02_ROSE.svg';
import m3Rose from '../assets/images/ARTISAN/COULEURS/ROSE/SVG/ARTISAN-03_ROSE.svg';

// Mascots Jaune (IPA)
import m1Jaune from '../assets/images/ARTISAN/COULEURS/JAUNE/SVG/ARTISAN-01_JAUNE.svg';
import m2Jaune from '../assets/images/ARTISAN/COULEURS/JAUNE/SVG/ARTISAN-02_JAUNE.svg';
import m3Jaune from '../assets/images/ARTISAN/COULEURS/JAUNE/SVG/ARTISAN-03_JAUNE.svg';

interface Slide {
  id: string;
  name: string;
  desc: string;
  alc: string;
  img: string;
  bg: string;
  navColor: string;
  labelColor: string;
  logo: string;
  mascots: [string, string, string];
}

const slides: Slide[] = [
  {
    id: 'blanche',
    name: 'Blanche',
    desc: "La Mie Blanche, brassée avec des céréales françaises et du pain au levain invendu, elle révèle des arômes délicats et une fraîcheur unique.",
    alc: "4.5° alc.",
    img: blancheImg,
    bg: "linear-gradient(135deg, #A4D8DD, #75A9B2)",
    navColor: "rgba(164, 216, 221, 0.96)",
    labelColor: "#d3741c",
    logo: logoOrange,
    mascots: [m1Orange, m2Orange, m3Orange]
  },
  {
    id: 'blonde',
    name: 'Blonde',
    desc: "Brassée avec amour, notre Blonde artisanale révèle des notes de céréales douces et une légère amertume désaltérante. Idéale pour se rafraîchir en toute occasion.",
    alc: "4.5° alc.",
    img: blondeImg,
    bg: "linear-gradient(135deg, #FDECB2, #F4D068)",
    navColor: "rgba(253, 236, 178, 0.96)",
    labelColor: "#c73176",
    logo: logoRose,
    mascots: [m1Rose, m2Rose, m3Rose]
  },
  {
    id: 'ipa',
    name: 'IPA',
    desc: "Une India Pale Ale audacieuse. Son houblonnage à cru offre une explosion d'agrumes et de fruits tropicaux avec une belle amertume en fin de bouche.",
    alc: "6° alc.",
    img: ipaImg,
    bg: "linear-gradient(135deg, #78B57D, #55965A)",
    navColor: "rgba(120, 181, 125, 0.96)",
    labelColor: "#fae000",
    logo: logoJaune,
    mascots: [m1Jaune, m2Jaune, m3Jaune]
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide: Slide = slides[current];

  useEffect(() => {
    window.dispatchEvent(new CustomEvent<string>('heroBgChange', { detail: slide.navColor }));
  }, [slide]);

  useEffect(() => {
    return () => window.dispatchEvent(new CustomEvent<null>('heroBgChange', { detail: null }));
  }, []);

  const btnStyle = {
    '--btn-color': slide.labelColor,
    borderColor: slide.labelColor,
    color: slide.labelColor,
    background: 'transparent'
  } as CSSProperties & { '--btn-color': string };

  return (
    <section id="hero" style={{ background: slide.bg, transition: 'background 0.8s ease' }}>
      <div className="h-split">
        <div className="hs-left">
          <img key={slide.id + '-logo'} src={slide.logo} alt="La Mie" className="h-big-logo" />

          <div className="h-glass-box" style={{ color: slide.labelColor }}>
            <div key={slide.id} className="h-content-anim">
              <h1 className="h-title">{slide.name}</h1>
              <p className="h-desc">{slide.desc}</p>
              <div className="h-bottom-row">
                <p className="h-alc">{slide.alc}</p>
                <Link to="/boutique" className="h-btn" style={btnStyle}>
                  Je découvre
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="hs-right">
          <img key={slide.id + '-img'} src={slide.img} className="h-bottle" alt={slide.name} />
        </div>

        {/* Mascottes en arrière plan réparties sur l'écran */}
        <div className="mascot-container">
          <img key={slide.id + '-m1'} src={slide.mascots[0]} className="floating-mascot m-1" alt="Artisan 1" />
          <img key={slide.id + '-m2'} src={slide.mascots[1]} className="floating-mascot m-2" alt="Artisan 2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

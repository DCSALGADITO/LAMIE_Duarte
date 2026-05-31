import { useState, useEffect } from 'react';
import logoSVG from '../assets/images/LOGOS/LOGO_LAMIE_HORIZONTAL/NOIR/LOGO_LAMIE_HORIZONTAL.svg';
import mascSVG from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-03.svg';

const AGE_GATE_KEY = 'lamie_age_confirmed';
const AGE_GATE_DURATION = 30 * 24 * 60 * 60 * 1000;

function AgeGate() {
  const [isVisible, setIsVisible] = useState(true);
  const [isOut, setIsOut] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(AGE_GATE_KEY);
    if (stored) {
      const ts = parseInt(stored, 10);
      if (Date.now() - ts < AGE_GATE_DURATION) {
        setIsVisible(false);
      }
    }
  }, []);

  const handleEnter = () => {
    localStorage.setItem(AGE_GATE_KEY, String(Date.now()));
    setIsOut(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 560);
  };

  const handleRefuse = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!isVisible) return null;

  return (
    <div id="gate" className={isOut ? 'out' : ''}>
      <style>{`
        .g-msc { transition: transform 0.3s ease-in-out; }
        .gbtn.y, .gbtn.n { transition: all 0.3s ease; }
      `}</style>
      <div className="g-logo">
        <img src={logoSVG} alt="La Mie Logo" style={{ width: '100%', height: 'auto', fill: 'var(--noir)' }} />
      </div>
      <img src={mascSVG} className="g-msc" alt="Mascot" />
      <h1 className="g-h">Avez-vous plus <br />de 18 ans ?</h1>
      <p className="g-sub">Bière artisanale ET Anti-gaspi</p>
      <div className="g-btns">
        <button className="gbtn y" onClick={handleEnter}>Oui !</button>
        <button className="gbtn n" onClick={handleRefuse}>Non</button>
      </div>
      <p className="g-legal">L'abus d'alcool est dangereux pour la santé, consommez avec modération.<br />La vente d'alcool est <strong>interdite aux mineurs</strong>. En continuant, vous certifiez avoir 18 ans ou plus.</p>
    </div>
  );
}

export default AgeGate;

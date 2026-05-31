import React, { useRef, useState, useEffect } from 'react';
import { PR } from '../utils/products';
import { Link } from 'react-router-dom';

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
const mapRange = (val, inMin, inMax, outMin, outMax) => {
  const p = clamp((val - inMin) / (inMax - inMin), 0, 1);
  return outMin + p * (outMax - outMin);
};

function AppleBeerScroll({ addToCart }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const scrollY = -top;
      // progress de 0 à 1
      const maxScroll = height - window.innerHeight;
      const p = clamp(scrollY / maxScroll, 0, 1);
      setProgress(p);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let bottleX = 0;
  let bottleRotY = 0;
  let bottleTiltZ = 0;
  let bottleScale = 1;
  
  let blondeOp = 1;
  let blancheOp = 0;
  let ipaOp = 0;

  let text1Op = 1;
  let text2Op = 0;
  let text3Op = 0;

  // Calculs cinématiques
  if (progress < 0.33) {
    // Phase 1 -> Transition 1
    bottleX = mapRange(progress, 0.15, 0.33, -20, 20);
    bottleRotY = mapRange(progress, 0.15, 0.33, 0, 360);
    bottleTiltZ = Math.sin(mapRange(progress, 0.15, 0.33, 0, Math.PI)) * 15; // Penche à droite
    bottleScale = 1 + Math.sin(mapRange(progress, 0.15, 0.33, 0, Math.PI)) * 0.15; // Gonfle légèrement
    
    blondeOp = mapRange(progress, 0.20, 0.28, 1, 0);
    blancheOp = mapRange(progress, 0.20, 0.28, 0, 1);
    ipaOp = 0;
    
    text1Op = mapRange(progress, 0.10, 0.18, 1, 0);
    text2Op = mapRange(progress, 0.30, 0.38, 0, 1);
    text3Op = 0;
  } else if (progress < 0.66) {
    // Phase 2 -> Transition 2
    bottleX = mapRange(progress, 0.48, 0.66, 20, -20);
    bottleRotY = mapRange(progress, 0.48, 0.66, 360, 720);
    bottleTiltZ = Math.sin(mapRange(progress, 0.48, 0.66, 0, Math.PI)) * -15; // Penche à gauche
    bottleScale = 1 + Math.sin(mapRange(progress, 0.48, 0.66, 0, Math.PI)) * 0.15;
    
    blondeOp = 0;
    blancheOp = mapRange(progress, 0.53, 0.61, 1, 0);
    ipaOp = mapRange(progress, 0.53, 0.61, 0, 1);
    
    text1Op = 0;
    text2Op = mapRange(progress, 0.43, 0.51, 1, 0);
    text3Op = mapRange(progress, 0.63, 0.71, 0, 1);
  } else {
    // Phase 3
    bottleX = -20;
    bottleRotY = 720;
    bottleTiltZ = 0;
    bottleScale = 1;
    blondeOp = 0;
    blancheOp = 0;
    ipaOp = 1;
    text1Op = 0;
    text2Op = 0;
    text3Op = 1;
  }

  // Animation fluide ("spring" effect) plus rapide
  const springTransition = 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease';

  const textContainerStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '35vw',
    minWidth: '300px',
    pointerEvents: 'none',
    transition: springTransition,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };

  const btnStyle = {
    padding: '16px 32px',
    fontSize: '14px',
    background: 'var(--noir)',
    color: 'var(--y)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '700',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginTop: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease, opacity 0.4s ease'
  };

  return (
    <section ref={containerRef} style={{ height: '180vh', position: 'relative', background: 'radial-gradient(circle at center, #ffffff 0%, var(--y) 100%)' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100vw', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1200px' }}>
        
        {/* Text 1: Droite (Blonde) */}
        <div style={{ ...textContainerStyle, transform: `translate(10vw, -50%) scale(${text1Op > 0.5 ? 1 : 0.95})`, opacity: text1Op, pointerEvents: text1Op > 0.5 ? 'auto' : 'none', alignItems: 'flex-start', textAlign: 'left' }}>
          <p className="s-eye" style={{ marginBottom: '15px', color: 'var(--rose)' }}>Nos bières</p>
          <h2 style={{ fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: '900', lineHeight: 1, marginBottom: '24px', textTransform: 'uppercase', color: 'var(--noir)', letterSpacing: '-0.02em' }}>{PR.blonde.name.split(' ')[0]}</h2>
          <p style={{ fontSize: '20px', opacity: 0.7, marginBottom: '30px', lineHeight: 1.6 }}>Une bière légère et désaltérante, brassée avec du pain invendu pour un impact positif concret. {PR.blonde.name.split(' ')[1]}</p>
          <button style={btnStyle} onClick={() => addToCart('blonde')}>Ajouter au panier</button>
        </div>

        {/* Text 2: Gauche (Blanche) */}
        <div style={{ ...textContainerStyle, transform: `translate(-45vw, -50%) scale(${text2Op > 0.5 ? 1 : 0.95})`, opacity: text2Op, pointerEvents: text2Op > 0.5 ? 'auto' : 'none', alignItems: 'flex-end', textAlign: 'right' }}>
          <p className="s-eye" style={{ marginBottom: '15px', color: 'var(--rose)' }}>Nos bières</p>
          <h2 style={{ fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: '900', lineHeight: 1, marginBottom: '24px', textTransform: 'uppercase', color: 'var(--noir)', letterSpacing: '-0.02em' }}>{PR.blanche.name.split(' ')[0]}</h2>
          <p style={{ fontSize: '20px', opacity: 0.7, marginBottom: '30px', lineHeight: 1.6 }}>Des notes d'agrumes et de coriandre, douce et rafraîchissante. {PR.blanche.name.split(' ')[1]}</p>
          <button style={btnStyle} onClick={() => addToCart('blanche')}>Ajouter au panier</button>
        </div>

        {/* Text 3: Droite (IPA) */}
        <div style={{ ...textContainerStyle, transform: `translate(10vw, -50%) scale(${text3Op > 0.5 ? 1 : 0.95})`, opacity: text3Op, pointerEvents: text3Op > 0.5 ? 'auto' : 'none', alignItems: 'flex-start', textAlign: 'left' }}>
          <p className="s-eye" style={{ marginBottom: '15px', color: 'var(--rose)' }}>Nos bières</p>
          <h2 style={{ fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: '900', lineHeight: 1, marginBottom: '24px', textTransform: 'uppercase', color: 'var(--noir)', letterSpacing: '-0.02em' }}>{PR.ipa.name.split(' ')[0]}</h2>
          <p style={{ fontSize: '20px', opacity: 0.7, marginBottom: '30px', lineHeight: 1.6 }}>Une belle amertume et des arômes intenses de fruits tropicaux. {PR.ipa.name.split(' ')[1]}</p>
          <button style={btnStyle} onClick={() => addToCart('ipa')}>Ajouter au panier</button>
        </div>

        {/* Bouteille 3D Container */}
        <div style={{ 
          position: 'absolute', top: '50%', left: '50%', width: '30vh', height: '65vh', 
          transform: `translate(calc(-50% + ${bottleX}vw), -50%) rotateY(${bottleRotY}deg) rotateZ(${bottleTiltZ}deg) scale(${bottleScale})`, 
          zIndex: 10, transformStyle: 'preserve-3d', transition: springTransition 
        }}>
          <img src={PR.blonde.img} style={{ position: 'absolute', width: '100%', height: '100%', top: '0', left: '0', opacity: blondeOp, objectFit: 'contain', transition: springTransition }} alt="Blonde" />
          <img src={PR.blanche.img} style={{ position: 'absolute', width: '100%', height: '100%', top: '0', left: '0', opacity: blancheOp, objectFit: 'contain', transition: springTransition }} alt="Blanche" />
          <img src={PR.ipa.img} style={{ position: 'absolute', width: '100%', height: '100%', top: '0', left: '0', opacity: ipaOp, objectFit: 'contain', transition: springTransition }} alt="IPA" />
          
          {/* Reflet 3D cylindrique (Effet Verre Rond) */}
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            WebkitMaskImage: `url(${PR.blonde.img})`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)',
            backgroundSize: '200% 100%',
            backgroundPosition: `${bottleRotY * 1.5}% 0`,
            mixBlendMode: 'overlay',
            transition: springTransition,
            zIndex: 5
          }} />
        </div>
        
      </div>
    </section>
  );
}

export default AppleBeerScroll;

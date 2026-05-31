import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoSVG from '../assets/images/LOGOS/LOGO_LAMIE_HORIZONTAL/NOIR/LOGO_LAMIE_HORIZONTAL.svg';
import masc1 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-01.svg';
import masc2 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-02.svg';
import masc3 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-03.svg';

const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const [mascIdx, setMascIdx] = useState<number>(0);
  const mascots: string[] = [masc1, masc2, masc3];

  useEffect(() => {
    const interval = setInterval(() => {
      setMascIdx((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (): void => {
    setSubscribed(true);
  };

  return (
    <footer id="footer">
      <div className="footer-layout">

        {/* Partie Gauche : Navigation Narrative, logo, paiement sécurisé */}
        <div className="footer-left" style={{ position: 'relative' }}>
          {/* Logo en Filigrane */}
          <img src={logoSVG} alt="" style={{ position: 'absolute', top: '-5%', left: '-5%', width: '600px', opacity: '0.04', pointerEvents: 'none', zIndex: '0' }} />

          <div className="fl-top" style={{ display: 'flex', flexDirection: 'column', zIndex: '1', position: 'relative', marginBottom: '40px' }}>
            <img src={logoSVG} alt="La Mie Logo" style={{ width: '100%', maxWidth: '120px', height: 'auto', marginBottom: '24px', marginTop: '3%' }} />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '80px', rowGap: '40px' }}>
              {/* Colonne 1 : Pages */}
              <div className="classic-nav" style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '200px' }}>
                <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: '900', marginBottom: '6px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Pages</p>
                <Link to="/" className="d-link">Accueil</Link>
                <Link to="/boutique" className="d-link">Boutique</Link>
                <Link to="/notre-demarche" className="d-link">Notre démarche unique</Link>
                <Link to="/ou-nous-trouver" className="d-link">Où nous trouver ?</Link>
                <Link to="/devenir-revendeur" className="d-link">Espace Pro / Revendeurs</Link>
                <Link to="/contact" className="d-link">Nous contacter</Link>

                <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '12px', marginTop: '32px' }}>
                  <a href="https://instagram.com/lamiebiere" target="_blank" rel="noreferrer" className="social-pill">
                    <span className="sp-name" style={{ display: 'flex', alignItems: 'center' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </span>
                    <span className="sp-id">@lamie_biere</span>
                  </a>
                  <a href="https://linkedin.com/company/la-mie-biere" target="_blank" rel="noreferrer" className="social-pill">
                    <span className="sp-name" style={{ display: 'flex', alignItems: 'center' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </span>
                    <span className="sp-id">@lamie_biere_pro</span>
                  </a>
                </div>
              </div>

              {/* Colonne 2 : L'Équipe (Illustration BD) */}
              <div className="footer-mascots-lineup" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', minWidth: '240px', paddingBottom: '10px' }}>
                <img src={masc1} alt="Mascotte 1" style={{ height: '80px', objectFit: 'contain', transform: 'translateX(15px) rotate(-5deg)', opacity: '0.9' }} />
                <img src={masc2} alt="Mascotte 2" style={{ height: '100px', objectFit: 'contain', zIndex: '2' }} />
                <img src={masc3} alt="Mascotte 3" style={{ height: '80px', objectFit: 'contain', transform: 'translateX(-15px) rotate(5deg)', opacity: '0.9' }} />
              </div>
            </div>
          </div>

          <div className="fl-bottom" style={{ color: 'rgba(255,255,255,0.6)', borderTop: 'none', paddingTop: '0', zIndex: '1', position: 'relative' }}>
            <div className="legal-pills" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <a href="#" className="l-pill">Mentions légales</a>
              <a href="#" className="l-pill">Politique de confidentialité</a>
              <a href="#" className="l-pill">CGV</a>
              <a href="#" className="l-pill">Plan du site</a>
              <div className="secure-payment-badge" style={{ marginLeft: '8px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                PAIEMENT SÉCURISÉ
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '20px', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p className="fbc">© 2026 Plus Une Miette SAS · 22 rue Lauriston, 75016 Paris · RCS 948 395 520</p>
                <p className="fbc">bonjour@lamiebiere.fr</p>
              </div>
            </div>
          </div>
        </div>

        {/* Partie Droite : Blocs Liquidglass (Revendeur en haut, Newsletter en bas) */}
        <div className="footer-right">
          <div className="f-comic-box f-revendeur">
            <h4 style={{ color: 'var(--noir)', fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: '700', marginBottom: '8px', textAlign: 'center', lineHeight: '1.3' }}>Vous êtes un pro ?</h4>
            <p style={{ color: 'var(--noir)', textAlign: 'center', marginBottom: '16px', fontSize: '14px', maxWidth: '90%', lineHeight: '1.4' }}>
              Proposez une bière artisanale, francilienne et engagée à vos clients.
            </p>
            <Link to="/devenir-revendeur" className="f-rev-btn" style={{ padding: '10px 24px', fontSize: '13px', borderRadius: '6px', fontWeight: '700' }}>DEVENIR REVENDEUR</Link>
          </div>

          <div className="f-comic-box f-news">
            <div className="mascot-crossfade" style={{ marginBottom: '6px', width: '50px', height: '50px' }}>
              {mascots.map((src: string, i: number) => (
                <img
                  key={i}
                  src={src}
                  className={`nl-msc crossfade-msc ${i === mascIdx ? 'active' : ''}`}
                  alt="Mascot Newsletter"
                />
              ))}
            </div>
            <h4 className="nl-h" style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: '1.3', color: 'var(--noir)', fontWeight: '700', marginBottom: '12px', textAlign: 'center' }}>
              Suivez les aventures<br />La Mie !
            </h4>
            <div className="nl-form" style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '360px', margin: '0 auto', flexDirection: 'column' }}>
              <input className="nl-in" type="email" placeholder="ton@email.fr" style={{ padding: '12px 16px', fontSize: '14px', borderRadius: '6px' }} />
              <button
                className="nl-btn"
                onClick={handleSubscribe}
                style={subscribed ? { background: 'var(--noir)', color: 'var(--y)', padding: '12px 24px', fontSize: '14px', borderRadius: '6px' } : { padding: '12px 24px', fontSize: '14px', borderRadius: '6px' }}
              >
                {subscribed ? 'Merci !' : "S'INSCRIRE"}
              </button>
            </div>
          </div>
        </div>

      </div>

      <span className="fleg">L'abus d'alcool est dangereux pour la santé. À consommer avec modération. Interdit aux mineurs de moins de 18 ans.</span>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoSVG from '../assets/images/LOGOS/LOGO_LAMIE_HORIZONTAL/NOIR/LOGO_LAMIE_HORIZONTAL.svg';
import cartIcon from '../assets/images/UTILE/cart.svg';

function Navbar({ cartItemsCount, openCart }) {
  const [isUp, setIsUp] = useState(false);
  const [navBg, setNavBg] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsUp(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleBgChange = (e) => setNavBg(e.detail);
    window.addEventListener('heroBgChange', handleBgChange);
    return () => window.removeEventListener('heroBgChange', handleBgChange);
  }, []);

  const navStyle = isUp && navBg ? { background: navBg, transition: 'background 0.8s ease, padding 0.3s' } : {};

  return (
    <nav id="nav" className={isUp ? 'up' : ''} style={navStyle}>
      <Link to="/" className="nlogo">
        <img src={logoSVG} alt="La Mie Logo" style={{ width: '100%', height: 'auto' }} />
      </Link>
      <ul className="nlinks">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/boutique">Boutique</Link></li>
        <li><Link to="/notre-demarche">Notre Démarche</Link></li>
        <li><Link to="/ou-nous-trouver">Où nous trouver ?</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="nright" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link to="/devenir-revendeur" className="nrevendeur">Devenir Revendeur</Link>
        <button className="ncart-icon" onClick={openCart} aria-label="Ouvrir le panier">
          <img src={cartIcon} alt="Panier" style={{ width: '32px', height: '32px' }} />
          <span className="nbadge-icon">{cartItemsCount}</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

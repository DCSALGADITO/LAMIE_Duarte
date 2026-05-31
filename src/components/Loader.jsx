import { useEffect, useState } from 'react';
import logoSVG from '../assets/images/LOGOS/LOGO_LAMIE_HORIZONTAL/NOIR/LOGO_LAMIE_HORIZONTAL.svg';

function Loader() {
  const [isOut, setIsOut] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsOut(true);
    }, 900);
    
    const timer2 = setTimeout(() => {
      setIsHidden(true);
    }, 1600); // 900 + 700

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div id="loader" className={isOut ? 'out' : ''}>
      <div className="load-logo">
        <img src={logoSVG} alt="La Mie Logo" style={{ width: '100%', height: 'auto' }} />
      </div>
      <div className="load-bar"><div className="load-fill"></div></div>
    </div>
  );
}

export default Loader;

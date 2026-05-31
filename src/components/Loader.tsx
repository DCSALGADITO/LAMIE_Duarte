import { useEffect, useState } from 'react';
import logoSVG from '../assets/images/LOGOS/LOGO_LAMIE_HORIZONTAL/NOIR/LOGO_LAMIE_HORIZONTAL.svg';

const Loader: React.FC = () => {
  const [isOut, setIsOut] = useState<boolean>(false);
  const [isHidden, setIsHidden] = useState<boolean>(false);

  useEffect(() => {
    const timer1: ReturnType<typeof setTimeout> = setTimeout(() => {
      setIsOut(true);
    }, 900);

    const timer2: ReturnType<typeof setTimeout> = setTimeout(() => {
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
};

export default Loader;

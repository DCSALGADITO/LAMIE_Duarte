import { PR, Product } from '../utils/products';
import mascSVG from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-02.svg';

export interface ImpactProps {
  cart?: Record<string, number>;
  hideCalculator: boolean;
  onlyCalculator: boolean;
}

const Impact: React.FC<ImpactProps> = ({ cart, hideCalculator, onlyCalculator }) => {
  const items: [string, number][] = Object.entries(cart || {});
  const qty = items.reduce((sum, [, q]) => sum + q, 0);

  const pain = qty * 12;
  const eau = qty * 12 * 27;
  const co2 = qty * 12 * 10;

  return (
    <section id="impact">
      {!onlyCalculator && (
        <>
          <div className="impact-intro rv">
            <div className="impact-bg">IMPACT</div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <p className="impact-ey">Une bière, deux coups</p>
            </div>
          </div>

          <div className="impact-cols stg">
            <div className="impact-col env">
              <div className="ic-label"><span className="ic-label-dot"></span>Impact environnemental</div>
              <h3 className="ic-title">ANTI <span>GASPI</span></h3>
              <div className="ic-stats">
                <div className="ic-stat">
                  <div className="ic-stat-n">27L</div>
                  <div className="ic-stat-l">D'eau économisés par bouteille grâce au pain recyclé, remplaçant jusqu'à un tiers du malt.</div>
                </div>
                <div className="ic-stat">
                  <div className="ic-stat-n">10g</div>
                  <div className="ic-stat-l">De CO₂ évités par bouteille : moins de besoin en malt, moins d'énergie utilisée pour le produire.</div>
                </div>
                <div className="ic-stat">
                  <div className="ic-stat-n">1</div>
                  <div className="ic-stat-l">Tranche de pain invendu revalorisée par bouteille donc moins de gaspillage alimentaire !</div>
                </div>
              </div>
              <img src={mascSVG} className="ic-msc" alt="Mascot Env" />
            </div>

            <div className="impact-col social">
              <div className="ic-label"><span className="ic-label-dot"></span>Impact social</div>
              <h3 className="ic-title">POUR <span>AUTRUI</span></h3>
              <div className="ic-stats">
                <div className="ic-stat">
                  <div className="ic-stat-n">2</div>
                  <div className="ic-stat-l">Personnes en insertion sociale soutenues par chaque bouteille vendue via nos partenaires associatifs.</div>
                </div>
                <div className="ic-stat">
                  <div className="ic-stat-n">100%</div>
                  <div className="ic-stat-l">De nos pains sont collectés via des associations partenaires</div>
                </div>
                <div className="ic-stat">
                  <div className="ic-stat-n">IDF</div>
                  <div className="ic-stat-l">Brassée en Île-de-France avec un circuit court du pain à la bouteille.</div>
                </div>
              </div>
              <img src={mascSVG} className="ic-msc" alt="Mascot Social" />
            </div>
          </div>
        </>
      )}

      {!hideCalculator && (
        <div className="impact-calc rv">
          <div className="calc-inner">
            <div className="calc-left">
              <div className="calc-h">Votre panier, <br /> votre impact</div>
              <p className="calc-sub">Ajoutez des bières à votre panier et voyez l'impact social et environnemental que vous aurez !</p>
              <img src={mascSVG} className="calc-msc" alt="Mascot Calc" />
            </div>
            <div className="calc-right">
              {!qty ? (
                <div className="calc-empty" id="calc-empty">
                  <span className="ce-icon">0</span>
                  <p className="ce-txt">Votre panier est vide.<br />Ajoutez des bières pour voir votre impact !</p>
                  <button className="ce-btn" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Choisir mes bières</button>
                </div>
              ) : (
                <div id="calc-filled">
                  <div className="calc-vals">
                    <div className="cv-cell"><div className="cv-n pop">{pain}</div><div className="cv-l">Tranches de pain sauvées</div></div>
                    <div className="cv-cell"><div className="cv-n pop">{eau}</div><div className="cv-l">Litres d'eau économisés</div></div>
                    <div className="cv-cell"><div className="cv-n pop">{co2}g</div><div className="cv-l">CO₂ évités</div></div>
                  </div>
                  <div className="calc-breakdown">
                    <div className="cb-title">Détail par bière</div>
                    {items.map(([id, q]) => {
                      const product: Product = PR[id];
                      return (
                        <div className="cb-row" key={id}>
                          <span>{product.name} × {q}</span>
                          <span className="cb-val">{q} tranche{q > 1 ? 's' : ''} · {q * 27}L · {q * 10}g CO₂</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="calc-note">Basé sur votre panier. 1 pack contient 12 bouteilles La Mie</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Impact;

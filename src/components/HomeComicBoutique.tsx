import { PR, Product } from '../utils/products';

export interface HomeComicBoutiqueProps {
  addToCart: (id: string) => void;
}

const productDetails: Record<string, {
  num: string;
  bgColor: string;
  titleColor: string;
  deg: string;
  tags: string[];
  desc: string;
}> = {
  blonde: {
    num: '01',
    bgColor: '#F9F1A5',
    titleColor: 'var(--rose)',
    deg: '4.5% ALC./VOL.',
    tags: ['FRAÎCHE', 'EQUILIBRÉE', 'ACCESSIBLE'],
    desc: 'Arômes légers et fruités avec une touche biscuitée, toastée en fin de bouche.',
  },
  blanche: {
    num: '02',
    bgColor: '#CEE6F5',
    titleColor: 'var(--orange)',
    deg: '4.5% ALC./VOL.',
    tags: ['LÉGÈRE', 'DOUCE', 'FRUITÉE'],
    desc: "Mélange harmonieux d'arômes d'agrumes et de saveurs acidulées.",
  },
  ipa: {
    num: '03',
    bgColor: '#84BF7E',
    titleColor: 'var(--noir)',
    deg: '6% ALC./VOL.',
    tags: ['PARFUMÉE', 'LÉGÈREMENT HOUBLONNÉE'],
    desc: "Amertume légère, arômes d'agrumes et fruits exotiques prononcés.",
  },
};

const HomeComicBoutique: React.FC<HomeComicBoutiqueProps> = ({ addToCart }) => {
  const productsList: Product[] = Object.values(PR);

  return (
    <section id="home-comic-boutique" style={{ position: 'relative' }}>
      <div className="hcb-global-star">100%<br/>Anti-gaspi</div>
      <div className="hcb-header stg">
        <h2 className="hcb-title">Nos Bières</h2>
        <p className="hcb-subtitle">Découvrez nos 3 recettes artisanales et engagées !</p>
      </div>

      <div className="hcb-grid stg">
        {productsList.map((product: Product) => {
          const details = productDetails[product.id] || {
            num: '00',
            bgColor: '#fff',
            titleColor: 'var(--noir)',
            deg: '',
            tags: [],
            desc: '',
          };

          return (
            <div key={product.id} className={`hcb-panel ${product.id}`} style={{ backgroundColor: details.bgColor }}>
              <div className="hcb-panel-inner">
                <div className="ptop" style={{ padding: '0 0 16px 0', position: 'relative', textAlign: 'left' }}>
                  <h3 className="pname" style={{ color: details.titleColor, fontSize: 'clamp(36px, 4vw, 54px)', margin: 0 }}>
                    {product.name.split(' ')[0]}
                  </h3>
                  <div className="pdeg" style={{ margin: '8px 0 0' }}>{details.deg}</div>
                  <div className="ptags" style={{ margin: '12px 0 0', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {details.tags.map((tag) => (
                      <span
                        key={tag}
                        className="ptag"
                        style={{
                          color: details.titleColor,
                          borderColor: details.titleColor,
                          opacity: 0.8,
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          border: '1.5px solid currentColor',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="pdesc" style={{ margin: '14px 0 0', maxWidth: '100%', color: 'var(--noir)', opacity: 0.8, fontSize: '14px', lineHeight: 1.5 }}>
                    {details.desc}
                  </p>
                </div>

                <div className="hcb-img-wrapper" style={{ padding: '16px 0' }}>
                  <img src={product.img} alt={product.name} className="hcb-img" />
                </div>

                <div className="hcb-panel-bottom" style={{ marginTop: 'auto' }}>
                  <div className="hcb-action">
                    <div className="hcb-price-wrapper">
                      <span className="hcb-price">{product.price.toFixed(2).replace('.', ',')} €</span>
                      <span className="hcb-price-sub">/ pack de 12</span>
                    </div>
                    <button className="hcb-add-btn" onClick={() => addToCart(product.id)}>+ PANIER</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HomeComicBoutique;

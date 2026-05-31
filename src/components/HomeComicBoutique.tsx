import { PR, Product } from '../utils/products';

export interface HomeComicBoutiqueProps {
  addToCart: (id: string) => void;
}

const HomeComicBoutique: React.FC<HomeComicBoutiqueProps> = ({ addToCart }) => {
  const productsList: Product[] = Object.values(PR);

  // Couleurs de fond pour le style BD
  const bgColors: string[] = ['var(--y)', 'var(--rose)', 'var(--bleu)'];

  return (
    <section id="home-comic-boutique" style={{ position: 'relative' }}>
      <div className="hcb-global-star">100%<br/>Anti-gaspi</div>
      <div className="hcb-header stg">
        <h2 className="hcb-title">Notre Gamme</h2>
        <p className="hcb-subtitle">Découvrez nos 3 recettes artisanales et engagées !</p>
      </div>

      <div className="hcb-grid stg">
        {productsList.map((product: Product, index: number) => {
          const bgColor = bgColors[index % bgColors.length];
          return (
            <div key={product.id} className="hcb-panel" style={{ backgroundColor: bgColor }}>
              <div className="hcb-panel-inner">
                <div className="hcb-panel-top">
                  <h3 className="hcb-name">{product.name.split(' ')[0]}</h3>
                  <span className="hcb-deg">{product.name.split(' ')[1]}</span>
                </div>
                <div className="hcb-img-wrapper">
                  <img src={product.img} alt={product.name} className="hcb-img" />
                </div>
                <div className="hcb-panel-bottom">
                  <p className="hcb-desc">Une {product.id} légère et désaltérante, brassée avec du pain invendu en Île-de-France.</p>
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

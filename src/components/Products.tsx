import { PR, Product } from '../utils/products';

export interface ProductsProps {
  addToCart: (id: string) => void;
}

const Products: React.FC<ProductsProps> = ({ addToCart }) => {
  return (
    <section id="products">
      <div className="prod-grid">
        {Object.values(PR).map((product: Product) => (
          <div key={product.id} className={`pcard ${product.id}`}>
            <div className="pcard-in">
              <div className="ptop">
                <div className="pname">{product.name.split(' ')[0]}</div>
                <div className="pdeg">{product.name.split(' ')[1]}</div>
                <div className="ptags">
                  <span className="ptag">Anti-gaspi</span>
                  <span className="ptag">Artisanale</span>
                </div>
                <p className="pdesc">Une {product.id} légère et désaltérante, brassée avec du pain invendu.</p>
              </div>
              <div className="pbot-wrap">
                <img src={product.img} className="pbot" alt={`Bouteille ${product.name}`} />
              </div>
              <div className="pfooter">
                <span className="pprice">{product.price.toFixed(2).replace('.', ',')} €</span>
                <span className="ppack">Pack de 12 bouteilles</span>
                <button className="padd" onClick={() => addToCart(product.id)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;

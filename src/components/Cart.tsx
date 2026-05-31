import { PR, Product } from '../utils/products';
import { Link } from 'react-router-dom';

export interface CartProps {
  isOpen: boolean;
  closeCart: () => void;
  cart: Record<string, number>;
  updQty: (id: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, closeCart, cart, updQty }) => {
  const items = Object.entries(cart);
  const qty = items.reduce((sum, [, q]) => sum + q, 0);
  const total = items.reduce((sum, [id, q]) => sum + PR[id].price * q, 0);

  return (
    <div id="cart" className={isOpen ? 'open' : ''}>
      <div className="ch">
        <h3 className="ch-t">Mon panier</h3>
        <button className="ch-x" onClick={closeCart}>×</button>
      </div>

      <div className="cb" id="cbody">
        {qty === 0 ? (
          <div className="c-nil" id="cnil">
            <span className="big">0</span>Ton panier est vide !<br />Ajoute des packs de bières.
          </div>
        ) : (
          items.map(([id, q]) => {
            const product: Product = PR[id];
            return (
              <div className="cit" key={id}>
                <img src={product.img} className="ci-img" alt={product.name} />
                <div className="ci-info">
                  <div className="ci-name">{product.name}</div>
                  <div className="ci-price">{product.price.toFixed(2).replace('.', ',')} €</div>
                  <div className="ci-qty">
                    <button className="cq" onClick={() => updQty(id, -1)}>−</button>
                    <span className="cqn">{q}</span>
                    <button className="cq" onClick={() => updQty(id, 1)}>+</button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {qty > 0 && (
        <div className="c-imp" id="c-imp">
          <p className="cit2">Ton impact avec cette commande</p>
          <div className="cir"><span className="cil">Tranches de pain sauvées</span><span className="civ">{qty * 12}</span></div>
          <div className="cir"><span className="cil">Litres d'eau économisés</span><span className="civ">{qty * 12 * 27}</span></div>
          <div className="cir"><span className="cil">CO₂ évités</span><span className="civ">{qty * 12 * 10}g</span></div>
        </div>
      )}

      <div className="cf">
        <div className="ctrow">
          <span className="ctl">Total TTC</span>
          <span className="ctv">{total.toFixed(2).replace('.', ',')} €</span>
        </div>
        {qty > 0 ? (
          <Link to="/checkout" className="btn-ord" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }} onClick={closeCart}>
            Commander
          </Link>
        ) : (
          <button className="btn-ord" id="bord" disabled>Commander</button>
        )}
      </div>
    </div>
  );
};

export default Cart;

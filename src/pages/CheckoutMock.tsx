import { PR, Product } from '../utils/products';
import { Link } from 'react-router-dom';

export interface CheckoutMockProps {
  cart: Record<string, number>;
}

const CheckoutMock: React.FC<CheckoutMockProps> = ({ cart }) => {
  const items = Object.entries(cart || {});
  const qty = items.reduce((sum, [, q]) => sum + q, 0);
  const total = items.reduce((sum, [id, q]) => sum + PR[id].price * q, 0);

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--gris)', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '24px', fontWeight: '900' }}>Paiement Sécurisé</h1>

        {qty === 0 ? (
          <div>
            <p style={{ marginBottom: '24px' }}>Votre panier est vide.</p>
            <Link to="/boutique" className="btn-fill">Retour à la boutique</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            <div>
              <h2 style={{ fontSize: '20px', marginBottom: '16px', fontWeight: '700' }}>Informations de livraison</h2>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input type="text" placeholder="Prénom" style={{ padding: '12px', border: '1px solid #ccc' }} />
                <input type="text" placeholder="Nom" style={{ padding: '12px', border: '1px solid #ccc' }} />
                <input type="text" placeholder="Adresse" style={{ padding: '12px', border: '1px solid #ccc' }} />
                <input type="text" placeholder="Code Postal" style={{ padding: '12px', border: '1px solid #ccc' }} />
                <input type="text" placeholder="Ville" style={{ padding: '12px', border: '1px solid #ccc' }} />
              </form>

              <h2 style={{ fontSize: '20px', marginTop: '32px', marginBottom: '16px', fontWeight: '700' }}>Carte Bancaire</h2>
              <div style={{ padding: '20px', border: '1px solid #eee', background: '#fafafa' }}>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>Simulation Stripe / PayPal</p>
                <input type="text" placeholder="Numéro de carte" style={{ padding: '12px', border: '1px solid #ccc', width: '100%', marginBottom: '8px' }} />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="text" placeholder="MM/AA" style={{ padding: '12px', border: '1px solid #ccc', width: '50%' }} />
                  <input type="text" placeholder="CVC" style={{ padding: '12px', border: '1px solid #ccc', width: '50%' }} />
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '20px', marginBottom: '16px', fontWeight: '700' }}>Récapitulatif</h2>
              <div style={{ background: '#f9f9f9', padding: '24px' }}>
                {items.map(([id, q]) => {
                  const product: Product = PR[id];
                  return (
                    <div key={id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span>{product.name} × {q}</span>
                      <strong>{(product.price * q).toFixed(2).replace('.', ',')} €</strong>
                    </div>
                  );
                })}
                <div style={{ borderTop: '2px solid var(--noir)', paddingTop: '16px', marginTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '24px', fontWeight: '900' }}>
                  <span>Total TTC</span>
                  <span>{total.toFixed(2).replace('.', ',')} €</span>
                </div>
              </div>

              <div style={{ marginTop: '24px', background: 'var(--vert)', padding: '20px' }}>
                <p style={{ fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>Votre Impact :</p>
                <ul style={{ fontSize: '14px', lineHeight: '1.6' }}>
                  <li>🍞 <strong>{qty * 12}</strong> tranches sauvées</li>
                  <li>💧 <strong>{qty * 12 * 27}L</strong> d'eau économisés</li>
                  <li>☁️ <strong>{qty * 12 * 10}g</strong> de CO₂ évités</li>
                </ul>
              </div>

              <button
                className="btn-fill"
                style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '18px' }}
                onClick={() => alert('Paiement simulé avec succès !')}
              >
                Payer {total.toFixed(2).replace('.', ',')} €
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutMock;

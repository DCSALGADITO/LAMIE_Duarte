import Products from '../components/Products';
import Impact from '../components/Impact';

export interface ShopProps {
  addToCart: (id: string) => void;
  cart: Record<string, number>;
}

const Shop: React.FC<ShopProps> = ({ addToCart, cart }) => {
  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#fff' }}>
      <Products addToCart={addToCart} />
      <Impact cart={cart} hideCalculator={false} onlyCalculator={true} />
    </div>
  );
};

export default Shop;

import Products from '../components/Products';
import Impact from '../components/Impact';

function Shop({ addToCart, cart }) {
  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#fff' }}>
      <Products addToCart={addToCart} />
      <Impact cart={cart} hideCalculator={false} onlyCalculator={true} />
    </div>
  );
}

export default Shop;

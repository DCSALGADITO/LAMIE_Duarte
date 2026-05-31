import Hero from '../components/Hero';
import Roadmap from '../components/Roadmap';
import HomeComicBoutique from '../components/HomeComicBoutique';
import HomeImpact from '../components/HomeImpact';
import Reviews from '../components/Reviews';

export interface HomeProps {
  cart: Record<string, number>;
  addToCart: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ cart, addToCart }) => {
  return (
    <>
      <Hero />
      <Roadmap />
      <HomeComicBoutique addToCart={addToCart} />
      <HomeImpact />
      <Reviews />
    </>
  );
};

export default Home;

import Hero from '../components/Hero';
import Roadmap from '../components/Roadmap';
import HomeComicBoutique from '../components/HomeComicBoutique';
import HomeImpact from '../components/HomeImpact';
import Reviews from '../components/Reviews';

function Home({ cart, addToCart }) {
  return (
    <>
      <Hero />
      <Roadmap />
      <HomeComicBoutique addToCart={addToCart} />
      <HomeImpact />
      <Reviews />
    </>
  );
}

export default Home;

interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

const Reviews: React.FC = () => {
  const baseReviews: Review[] = [
    { id: 1, name: "Julien M.", role: "Amateur de bières", text: "Une bière qui a du goût et du sens ! La Blanche est super rafraîchissante, je recommande vivement.", rating: 5 },
    { id: 2, name: "Sophie T.", role: "Cliente engagée", text: "L'IPA est vraiment réussie. L'amertume est parfaitement maîtrisée et le concept anti-gaspi est génial.", rating: 5 },
    { id: 3, name: "Marc D.", role: "Caviste indépendant", text: "Mes clients adorent le concept et le goût. Une vraie belle découverte brassicole en Île-de-France !", rating: 5 },
    { id: 4, name: "Lucas P.", role: "Restaurateur", text: "Parfait pour accompagner nos plats. Les clients posent des questions sur la démarche et adorent l'histoire.", rating: 5 },
    { id: 5, name: "Camille R.", role: "Étudiante", text: "Enfin une bière locale qui ne coûte pas une blinde tout en recyclant le pain. Le design est en plus super cool.", rating: 4 },
    { id: 6, name: "Antoine B.", role: "Boulanger partenaire", text: "Je suis fier de voir mes invendus transformés en un produit d'une telle qualité. Bravo La Mie Bière !", rating: 5 },
    { id: 7, name: "Elise C.", role: "Curieuse", text: "J'étais sceptique sur la bière au pain, mais le goût toasté de la rousse m'a convaincue à 100%.", rating: 5 },
  ];

  // Duplicate the array to create a seamless infinite scrolling loop
  const reviews: Review[] = [...baseReviews, ...baseReviews];

  return (
    <section id="reviews" className="rv">
      <div className="rev-intro">
        <p className="s-eye">Avis Clients</p>
        <h2 className="s-tit">Ils ont goûté, ils ont adoré</h2>
      </div>
      <div className="rev-marquee-container">
        <div className="rev-track">
          {reviews.map((rev: Review, index: number) => (
            <div key={`${rev.id}-${index}`} className="rev-card stg">
              <div className="rev-stars">
                {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
              </div>
              <p className="rev-text">"{rev.text}"</p>
              <div className="rev-author">
                <strong>{rev.name}</strong>
                <span>{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

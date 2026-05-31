import React from 'react';

function HomeImpact() {
  return (
    <section id="home-impact" className="rv">
      <div className="hi-top">
        <div className="hi-watermark">IMPACT</div>
        <p className="s-eye">UNE BIÈRE, DEUX COUPS</p>
        <h2 className="hi-main-title">
          <span className="text-noir">CHAQUE BOUTEILLE</span><br/>
          <span className="text-orange">A UN DOUBLE IMPACT</span>
        </h2>
        <p className="hi-desc-top">
          Boire La Mie, c'est agir deux fois : pour la planète et pour autrui.<br/>
          Et en plus, c'est bon et c'est français. Pas mal, non ?
        </p>
      </div>

      <div className="hi-bottom">
        <div className="hi-col hi-env stg">
          <div className="hi-badge badge-green">
            <span className="badge-dot"></span> IMPACT ENVIRONNEMENTAL
          </div>
          <h3 className="hi-col-title"><span className="text-noir">ANTI</span> <span className="text-green">GASPI</span></h3>
          
          <div className="hi-list">
            <div className="hi-item">
              <div className="hi-item-val text-green">12 L</div>
              <div className="hi-item-text">D'eau économisés par bouteille grâce au pain recyclé, remplaçant jusqu'à un tiers du malt.</div>
            </div>
            <div className="hi-item">
              <div className="hi-item-val text-green">8 g</div>
              <div className="hi-item-text">De CO₂ évités par bouteille : moins de besoin en malt, moins d'énergie utilisée pour le produire.</div>
            </div>
            <div className="hi-item">
              <div className="hi-item-val text-green">1</div>
              <div className="hi-item-text">Tranche de pain invendu revalorisée par bouteille donc moins de gaspillage alimentaire !</div>
            </div>
          </div>
        </div>

        <div className="hi-divider"></div>

        <div className="hi-col hi-soc stg">
          <div className="hi-badge badge-pink">
            <span className="badge-dot"></span> IMPACT SOCIAL
          </div>
          <h3 className="hi-col-title"><span className="text-noir">QUI A DU</span> <span className="text-pink">SENS</span></h3>
          
          <div className="hi-list">
            <div className="hi-item">
              <div className="hi-item-val text-pink">2</div>
              <div className="hi-item-text">Personnes en insertion sociale soutenues pour chaque bouteille vendue via nos partenaires associatifs.</div>
            </div>
            <div className="hi-item">
              <div className="hi-item-val text-pink">100%</div>
              <div className="hi-item-text">De nos pains sont collectés via des associations partenaires</div>
            </div>
            <div className="hi-item">
              <div className="hi-item-val text-pink">FR</div>
              <div className="hi-item-text">Imaginée, développée et brassée en France, avec un circuit court du pain à la bouteille.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeImpact;

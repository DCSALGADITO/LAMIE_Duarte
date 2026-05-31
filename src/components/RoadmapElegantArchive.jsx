import React from 'react';

function RoadmapElegantArchive() {
  const steps = [
    { num: "01", title: "Collecte du pain", desc: "Récupération des invendus de pain auprès de nos boulangers partenaires d'Île-de-France." },
    { num: "02", title: "Transformation", desc: "Le pain est trié, broyé et torréfié avec soin pour remplacer jusqu'à un tiers du malt." },
    { num: "03", title: "Brassage", desc: "Brassage artisanal avec un houblonnage précis pour des arômes uniques." },
    { num: "04", title: "Dégustation", desc: "La mise en bouteille. Résultat : une bière rafraîchissante, authentique et engagée !" },
  ];

  return (
    <section id="roadmap" className="rv">
      <div className="rm-intro">
        <p className="s-eye">Notre démarche</p>
        <h2 className="s-tit">De la boulangerie à la bouteille</h2>
        <p className="s-sub">Quatre étapes simples pour transformer un produit du quotidien en une boisson d'exception.</p>
      </div>
      
      <div className="rm-elegant-grid">
        {steps.map((step, idx) => (
          <div key={idx} className="rm-elegant-card">
            <div className="rm-elegant-num">{step.num}</div>
            <h3 className="rm-elegant-title">{step.title}</h3>
            <p className="rm-elegant-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RoadmapElegantArchive;

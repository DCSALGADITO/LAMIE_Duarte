import React, { useState } from 'react';

function RoadmapAccordionArchive() {
  const steps = [
    { num: "01", title: "Collecte du pain", desc: "Récupération des invendus de pain auprès de nos boulangers partenaires d'Île-de-France." },
    { num: "02", title: "Transformation", desc: "Le pain est trié, broyé et torréfié avec soin pour remplacer jusqu'à un tiers du malt." },
    { num: "03", title: "Brassage", desc: "Brassage artisanal avec un houblonnage précis pour des arômes uniques." },
    { num: "04", title: "Dégustation", desc: "La mise en bouteille. Résultat : une bière rafraîchissante, authentique et engagée !" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="roadmap" className="rv">
      <div className="rm-intro">
        <p className="s-eye">Notre démarche</p>
        <h2 className="s-tit">De la boulangerie à la bouteille</h2>
        <p className="s-sub">Quatre étapes simples pour transformer un produit du quotidien en une boisson d'exception.</p>
      </div>
      
      <div className="rm-accordion">
        {steps.map((step, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div 
              key={idx} 
              className={`rm-panel panel-${idx + 1} ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
            >
              <div className="rm-panel-bg"></div>
              <div className="rm-panel-content">
                <div className="rm-panel-num">{step.num}</div>
                
                <div className="rm-panel-text">
                  <h3 className="rm-panel-title">{step.title}</h3>
                  <p className="rm-panel-desc">{step.desc}</p>
                </div>

                <div className="rm-panel-vtitle-container">
                  <h3 className="rm-panel-vtitle">{step.title}</h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default RoadmapAccordionArchive;

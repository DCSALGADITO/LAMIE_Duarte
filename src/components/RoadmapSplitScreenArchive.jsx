import React, { useState, useEffect, useRef } from 'react';

function RoadmapSplitScreenArchive() {
  const steps = [
    { num: "01", title: "Collecte du pain", desc: "Récupération des invendus de pain auprès de nos boulangers partenaires d'Île-de-France." },
    { num: "02", title: "Transformation", desc: "Le pain est trié, broyé et torréfié avec soin pour remplacer jusqu'à un tiers du malt." },
    { num: "03", title: "Brassage", desc: "Brassage artisanal avec un houblonnage précis pour des arômes uniques." },
    { num: "04", title: "Dégustation", desc: "La mise en bouteille. Résultat : une bière rafraîchissante, authentique et engagée !" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      stepRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section id="roadmap" className="rv">
      <div className="rm-intro">
        <p className="s-eye">Notre démarche</p>
        <h2 className="s-tit">De la boulangerie à la bouteille</h2>
        <p className="s-sub">Quatre étapes simples pour transformer un produit du quotidien en une boisson d'exception.</p>
      </div>
      
      <div className="rm-split-layout">
        <div className="rm-left">
          <div className="rm-sticky-content">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className={`rm-big-number ${activeIndex === idx ? 'active' : ''}`}
              >
                {step.num}
              </div>
            ))}
          </div>
        </div>

        <div className="rm-right">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`rm-step-card ${activeIndex === idx ? 'active' : ''}`}
              ref={(el) => (stepRefs.current[idx] = el)}
              data-index={idx}
            >
              <h3 className="rm-step-title"><span>{step.num}.</span> {step.title}</h3>
              <p className="rm-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RoadmapSplitScreenArchive;

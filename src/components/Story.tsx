import mascSVG1 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-01.svg';
import mascSVG2 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-02.svg';
import mascSVG3 from '../assets/images/ARTISAN/NOIR/SVG/ARTISAN-03.svg';

const Story: React.FC = () => {
  return (
    <section id="story">
      <div className="story-top">
        <div>
          <h2 className="story-h">NOTRE<br /><span>DÉMARCHE</span></h2>
          <p className="story-p">La Mie transforme les invendus de pain des boulangeries en bières artisanales. <br /> Nous vous expliquons comment !</p>
          <span className="story-badge">Fondée à Paris en 2023</span>
        </div>
        <div>
          <div className="steps">
            <div className="step">
              <div className="snum">01</div>
              <div className="sbody">
                <div className="st">Collecte du pain</div>
                <div className="sd">Nous récupérons les invendus de pain auprès de nos boulangeries partenaires en circuit court.</div>
              </div>
            </div>
            <div className="step">
              <div className="snum">02</div>
              <div className="sbody">
                <div className="st">Transformation</div>
                <div className="sd">Le pain est séché puis broyé pour remplacer jusqu'à 30% du malt traditionnel.</div>
              </div>
            </div>
            <div className="step">
              <div className="snum">03</div>
              <div className="sbody">
                <div className="st">Brassage</div>
                <div className="sd">Brassée en Île-de-France, notre bière fermente pour offrir ses arômes uniques.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mascs-row">
        <div className="mc"><img src={mascSVG1} alt="Mascot 1" /></div>
        <div className="mc"><img src={mascSVG2} alt="Mascot 2" /></div>
        <div className="mc"><img src={mascSVG3} alt="Mascot 3" /></div>
      </div>
    </section>
  );
};

export default Story;

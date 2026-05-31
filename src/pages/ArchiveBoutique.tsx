import AppleBeerScroll from '../components/AppleBeerScroll';

export interface ArchiveBoutiqueProps {
  addToCart: (id: string) => void;
}

const ArchiveBoutique: React.FC<ArchiveBoutiqueProps> = ({ addToCart }) => {
  return (
    <div style={{ paddingTop: '140px', paddingBottom: '60px', background: 'var(--y)', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: '900', color: 'var(--rose)' }}>Archive Boutique</h1>
        <p style={{ opacity: 0.6, marginTop: '10px', fontSize: '14px' }}>L'ancienne présentation défilante façon "Apple"</p>
      </div>
      <AppleBeerScroll addToCart={addToCart} />
    </div>
  );
};

export default ArchiveBoutique;

import { FormEvent } from 'react';

const DevenirRevendeur: React.FC = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert('Demande envoyée !');
  };

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--y)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '900', textTransform: 'uppercase', marginBottom: '16px', lineHeight: '1.1' }}>Devenir Revendeur</h1>
        <p style={{ fontSize: '18px', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px' }}>
          Vous êtes un professionnel et vous souhaitez proposer La Mie Bière à vos clients ? Remplissez ce formulaire et nous vous contacterons.
        </p>
        <form
          style={{ background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', textAlign: 'left', marginBottom: '64px' }}
          onSubmit={handleSubmit}
        >
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Nom de l'établissement</label>
            <input type="text" required style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', fontFamily: 'inherit' }} placeholder="Bar Le Central" />
          </div>
          <button type="submit" className="btn-fill" style={{ width: '100%', padding: '20px', fontSize: '18px' }}>
            Envoyer ma demande
          </button>
        </form>
      </div>
    </div>
  );
};

export default DevenirRevendeur;

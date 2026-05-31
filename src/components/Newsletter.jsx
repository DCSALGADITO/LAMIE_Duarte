import React, { useState } from 'react';

function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Merci pour votre inscription à la newsletter !');
    setEmail('');
  };

  return (
    <div style={{ background: 'var(--rose)', padding: '80px 20px', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '900', textTransform: 'uppercase', marginBottom: '16px', color: 'var(--noir)' }}>
          Rejoignez le mouvement
        </h2>
        <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.8, color: 'var(--noir)' }}>
          Inscrivez-vous à notre newsletter pour ne rater aucune de nos cuvées spéciales et nos bons plans anti-gaspi !
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            required
            style={{
              padding: '16px 24px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '50px',
              flex: '1',
              minWidth: '250px',
              fontFamily: 'inherit'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '16px 32px',
              fontSize: '16px',
              background: 'var(--noir)',
              color: 'var(--y)',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              transition: 'transform 0.2s ease'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            S'inscrire
          </button>
        </form>
      </div>
    </div>
  );
}

export default Newsletter;

import { FormEvent } from 'react';
import Newsletter from '../components/Newsletter';

const Contact: React.FC = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert('Message envoyé avec succès !');
  };

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--gris)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '900', textTransform: 'uppercase', marginBottom: '16px', lineHeight: '1.1' }}>Restons en contact</h1>
        <p style={{ fontSize: '18px', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px' }}>
          Vous avez une question, une proposition de partenariat ou vous souhaitez simplement nous faire un coucou ? Écrivez-nous !
        </p>

        <form
          style={{ background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', textAlign: 'left', marginBottom: '64px' }}
          onSubmit={handleSubmit}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Prénom</label>
              <input type="text" required style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', fontFamily: 'inherit' }} placeholder="Jean" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Nom</label>
              <input type="text" required style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', fontFamily: 'inherit' }} placeholder="Dupont" />
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Email</label>
            <input type="email" required style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', fontFamily: 'inherit' }} placeholder="jean.dupont@email.com" />
          </div>
          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Message</label>
            <textarea required rows={5} style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', fontFamily: 'inherit', resize: 'vertical' }} placeholder="Votre message..."></textarea>
          </div>
          <button type="submit" className="btn-fill" style={{ width: '100%', padding: '20px', fontSize: '18px' }}>
            Envoyer mon message
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap', marginBottom: '64px' }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '900', marginBottom: '8px' }}>Email</h3>
            <p style={{ fontSize: '16px', opacity: 0.8 }}>bonjour@lamiebiere.fr</p>
          </div>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '900', marginBottom: '8px' }}>Atelier</h3>
            <p style={{ fontSize: '16px', opacity: 0.8 }}>22 rue Lauriston, 75016 Paris</p>
          </div>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '900', marginBottom: '8px' }}>Réseaux</h3>
            <p style={{ fontSize: '16px', opacity: 0.8 }}><a href="#" style={{ color: 'inherit' }}>Instagram</a> · <a href="#" style={{ color: 'inherit' }}>LinkedIn</a></p>
          </div>
        </div>
      </div>

      {/* On ajoute le module Newsletter à la fin de la page de contact */}
      <Newsletter />
    </div>
  );
};

export default Contact;

import React from 'react';
import { useTranslation } from 'react-i18next';

const Avatar = () => {
  const { t } = useTranslation();

  return (
    <div style={{
      textAlign: 'center',
      margin: '20px auto',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      width: '220px',
      boxShadow: '0 0 8px rgba(0,0,0,0.15)'
    }}>
      <img 
        src="/avatar.gif" 
        alt="Virtual Teacher Avatar" 
        width={150} 
        height={150}
        style={{ borderRadius: '50%' }}
      />
      <p style={{ fontWeight: '600', fontSize: '18px', marginTop: '10px' }}>
        {t('avatarGreeting')}
      </p>
    </div>
  );
};

export default Avatar;

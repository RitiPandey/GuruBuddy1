import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();

  return (
    <div style={{
      marginBottom: '20px',
      textAlign: 'center'
    }}>
      <label style={{ marginRight: '10px', fontWeight: 'bold' }}>{t('selectLanguage')}:</label>
      <select 
        value={i18n.language} 
        onChange={e => i18n.changeLanguage(e.target.value)} 
        style={{
          padding: '8px 12px',
          fontSize: '16px',
          borderRadius: '5px',
          border: '1px solid #aaa'
        }}
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;

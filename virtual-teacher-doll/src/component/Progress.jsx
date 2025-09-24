import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Progress = () => {
  const { t } = useTranslation();
  const [progress, setProgress] = useState({ score: 0, total: 0 });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('vtd-progress'));
    if (saved) {
      setProgress(saved);
    }
  }, []);

  return (
    <section style={{
      margin: '30px auto 60px',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      maxWidth: '600px',
      backgroundColor: '#e8f0fe',
      fontSize: '18px'
    }}>
      <h2>{t('progressTitle')}</h2>
      <p>{`${t('yourScore')}: ${progress.score} ${t('scoreOutOf')} ${progress.total}`}</p>
    </section>
  );
};

export default Progress;

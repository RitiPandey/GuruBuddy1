import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const Lesson = ({ language }) => {
  const { t } = useTranslation();
  const [lessonText, setLessonText] = useState('');

  useEffect(() => {
    fetch(`/data/lessons_${language}.json`)
      .then(res => res.json())
      .then(data => setLessonText(data[0]?.text || ''))
      .catch(console.error);
  }, [language]);

  return (
    <section style={{
      margin: '30px auto',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      maxWidth: '600px',
      backgroundColor: '#f9f9f9',
      fontSize: '18px',
      lineHeight: '1.6'
    }}>
      <h2 style={{ marginBottom: '15px' }}>{t('lessonTitle')}</h2>
      <p>{lessonText}</p>
    </section>
  );
};

export default Lesson;

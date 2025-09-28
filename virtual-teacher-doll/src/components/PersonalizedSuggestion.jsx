import React from 'react';
import { useTranslation } from 'react-i18next';

const PersonalizedSuggestion = ({ score, total }) => {
  const { t } = useTranslation();
  const percentage = (score / total) * 100;
  
  let message = '';
  let color = '';
  let emoji = '';
  
  if (percentage >= 80) {
    message = t('excellent');
    color = '#27ae60';
    emoji = '🌟';
  } else if (percentage >= 50) {
    message = t('good');
    color = '#f39c12';
    emoji = '👍';
  } else {
    message = t('needImprovement');
    color = '#e74c3c';
    emoji = '📚';
  }

  return (
    <div style={{
      marginTop: '20px',
      padding: '15px',
      border: `2px solid ${color}`,
      borderRadius: '8px',
      backgroundColor: `${color}15`,
      textAlign: 'center'
    }}>
      <h4 style={{ color: color, margin: '0 0 10px 0' }}>
        {emoji} Personalized Suggestion
      </h4>
      <p style={{ margin: 0, fontSize: '16px' }}>
        {message}
      </p>
    </div>
  );
};

export default PersonalizedSuggestion;

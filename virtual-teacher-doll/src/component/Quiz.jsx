import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Quiz = ({ language, onComplete }) => {
  const { t } = useTranslation();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  useEffect(() => {
    fetch(`/data/quiz_${language}.json`)
      .then(res => res.json())
      .then(setQuestions)
      .catch(console.error);
  }, [language]);

  const handleAnswer = (answer) => {
    if (answer === questions[currentIndex].correct) {
      setScore(score + 1);
    }
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowScore(true);
      onComplete(score + (answer === questions[currentIndex].correct ? 1 : 0));
    }
  };

  if (!questions.length) return <p>Loading {t('quizTitle')}...</p>;

  return (
    <section style={{
      margin: '30px auto',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      maxWidth: '600px',
      backgroundColor: '#f3faff',
      fontSize: '18px'
    }}>
      {!showScore ? (
        <>
          <h2 style={{ marginBottom: '15px' }}>{t('quizTitle')}</h2>
          <p style={{ fontWeight: '600' }}>{questions[currentIndex].question}</p>
          <div style={{ marginTop: '10px' }}>
            {questions[currentIndex].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                style={{
                  margin: '5px',
                  padding: '10px 15px',
                  fontSize: '16px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  border: 'none',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  backgroundColor: '#4a90e2',
                  color: 'white'
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <h2>{t('yourScore')}: {score} {t('scoreOutOf')} {questions.length}</h2>
      )}
    </section>
  );
};

export default Quiz;

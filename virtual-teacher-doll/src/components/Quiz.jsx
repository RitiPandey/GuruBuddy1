// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import Avatar from './Avatar';

// const QuizPage = () => {
//   const { t, i18n } = useTranslation();
//   const [questions, setQuestions] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [score, setScore] = useState(0);
//   const [showScore, setShowScore] = useState(false);
//   const [quizStarted, setQuizStarted] = useState(false);
//   const [completedQuizzes, setCompletedQuizzes] = useState([]);

//   useEffect(() => {
//     fetch(`/data/quiz_${i18n.language}.json`)
//       .then(res => res.json())
//       .then(data => setQuestions(data))
//       .catch(err => console.error('Error loading quiz:', err));

//     const completed = JSON.parse(localStorage.getItem('completedQuizzes')) || [];
//     setCompletedQuizzes(completed);
//   }, [i18n.language]);

//   const startQuiz = () => {
//     setQuizStarted(true);
//     setCurrentIndex(0);
//     setScore(0);
//     setShowScore(false);
//   };

//   const handleAnswer = (answer) => {
//     const isCorrect = answer === questions[currentIndex].correct;
//     if (isCorrect) {
//       setScore(score + 1);
//     }

//     if (currentIndex + 1 < questions.length) {
//       setCurrentIndex(currentIndex + 1);
//     } else {
//       const finalScore = score + (isCorrect ? 1 : 0);
//       setShowScore(true);
      
//       // Save quiz completion
//       const quizId = `quiz_${Date.now()}`;
//       const newCompleted = [...completedQuizzes, {
//         id: quizId,
//         score: finalScore,
//         total: questions.length,
//         date: new Date().toISOString()
//       }];
//       setCompletedQuizzes(newCompleted);
//       localStorage.setItem('completedQuizzes', JSON.stringify(newCompleted));
//     }
//   };

//   const resetQuiz = () => {
//     setQuizStarted(false);
//     setShowScore(false);
//     setCurrentIndex(0);
//     setScore(0);
//   };

//   return (
//     <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
//       <Avatar page="quiz" />
      
//       <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
//         🎯 {t('quiz')}
//       </h2>

//       {!quizStarted ? (
//         <div style={{
//           background: 'white',
//           padding: '40px',
//           borderRadius: '20px',
//           textAlign: 'center',
//           boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
//         }}>
//           <h3 style={{ marginBottom: '20px', color: '#333' }}>
//             Ready for a Quiz Challenge?
//           </h3>
//           <p style={{ marginBottom: '30px', color: '#666', fontSize: '16px' }}>
//             Test your knowledge with interactive questions!
//           </p>
//           <button
//             onClick={startQuiz}
//             style={{
//               padding: '15px 30px',
//               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//               color: 'white',
//               border: 'none',
//               borderRadius: '12px',
//               fontSize: '18px',
//               fontWeight: 'bold',
//               cursor: 'pointer',
//               boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
//             }}
//           >
//             🚀 Start Quiz
//           </button>
//         </div>
//       ) : !showScore ? (
//         <div style={{
//           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//           color: 'white',
//           padding: '30px',
//           borderRadius: '20px',
//           boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
//         }}>
//           <div style={{ textAlign: 'center', marginBottom: '20px' }}>
//             <h3>Question {currentIndex + 1} of {questions.length}</h3>
//             <div style={{
//               background: 'rgba(255,255,255,0.2)',
//               height: '8px',
//               borderRadius: '4px',
//               margin: '10px 0'
//             }}>
//               <div style={{
//                 background: 'white',
//                 height: '100%',
//                 width: `${((currentIndex + 1) / questions.length) * 100}%`,
//                 borderRadius: '4px',
//                 transition: 'width 0.3s ease'
//               }} />
//             </div>
//           </div>

//           <div style={{
//             background: 'rgba(255,255,255,0.1)',
//             padding: '25px',
//             borderRadius: '15px',
//             marginBottom: '25px'
//           }}>
//             <h4 style={{ 
//               fontSize: '20px',
//               marginBottom: '25px',
//               textAlign: 'center'
//             }}>
//               {questions[currentIndex]?.question}
//             </h4>
            
//             <div style={{
//               display: 'grid',
//               gap: '15px',
//               gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'
//             }}>
//               {questions[currentIndex]?.options.map((option, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => handleAnswer(option)}
//                   style={{
//                     padding: '15px 20px',
//                     fontSize: '16px',
//                     borderRadius: '12px',
//                     border: 'none',
//                     background: 'white',
//                     color: '#667eea',
//                     cursor: 'pointer',
//                     fontWeight: 'bold',
//                     transition: 'all 0.3s ease',
//                     boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
//                   }}
//                   onMouseOver={(e) => {
//                     e.target.style.transform = 'translateY(-3px)';
//                     e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
//                   }}
//                   onMouseOut={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
//                   }}
//                 >
//                   {option}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div style={{
//           background: 'white',
//           padding: '40px',
//           borderRadius: '20px',
//           textAlign: 'center',
//           boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
//         }}>
//           <div style={{ fontSize: '60px', marginBottom: '20px' }}>
//             {score >= questions.length * 0.8 ? '🎉' : score >= questions.length * 0.5 ? '👍' : '📚'}
//           </div>
//           <h3 style={{ color: '#333', marginBottom: '15px' }}>
//             {t('quizCompleted')}
//           </h3>
//           <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
//             {t('yourScore')}: {score} {t('scoreOutOf')} {questions.length}
//           </p>
//           <p style={{ fontSize: '18px', color: '#666', margin: '20px 0' }}>
//             Accuracy: {Math.round((score / questions.length) * 100)}%
//           </p>
//           <button
//             onClick={resetQuiz}
//             style={{
//               padding: '15px 30px',
//               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//               color: 'white',
//               border: 'none',
//               borderRadius: '12px',
//               fontSize: '16px',
//               fontWeight: 'bold',
//               cursor: 'pointer',
//               marginRight: '15px'
//             }}
//           >
//             🔄 Try Again
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QuizPage;


// // import React, { useState, useEffect } from 'react';
// // import { useTranslation } from 'react-i18next';
// // import Avatar from './Avatar';

// // const QuizPage = () => {
// //   const { t, i18n } = useTranslation();
// //   const [quizQuestions, setQuizQuestions] = useState([]);
// //   const [index, setIndex] = useState(0);
// //   const [selected, setSelected] = useState('');
// //   const [score, setScore] = useState(0);
// //   const [showScore, setShowScore] = useState(false);

// //   useEffect(() => {
// //     fetch(`/data/quiz_${i18n.language}.json`)
// //       .then(res => res.json())
// //       .then(data => {
// //         setQuizQuestions(data);
// //         setIndex(0);
// //         setSelected('');
// //         setScore(0);
// //         setShowScore(false);
// //       });
// //   }, [i18n.language]);

// //   if (!quizQuestions.length) {
// //     return <p>Loading...</p>;
// //   }

// //   const handleAnswer = () => {
// //     if (selected === '') return;
// //     if (selected === quizQuestions[index].correct) {
// //       setScore(score + 1);
// //     }
// //     if (index + 1 < quizQuestions.length) {
// //       setIndex(index + 1);
// //       setSelected('');
// //     } else {
// //       setShowScore(true);
// //     }
// //   };

// //   return (
// //     <div style={{ padding: 20, maxWidth: 700, margin: '0 auto' }}>
// //       <Avatar />

// //       {!showScore ? (
// //         <>
// //           <h2>{t('quiz')}</h2>
// //           <p>{quizQuestions[index].question}</p>
// //           <div>
// //             {quizQuestions[index].options.map((opt, i) => (
// //               <div key={i}>
// //                 <input 
// //                   type="radio" 
// //                   id={`opt-${i}`} 
// //                   name="quiz" 
// //                   value={opt}
// //                   checked={selected === opt}
// //                   onChange={() => setSelected(opt)}
// //                 />
// //                 <label htmlFor={`opt-${i}`}>{opt}</label>
// //               </div>
// //             ))}
// //           </div>
// //           <button onClick={handleAnswer} style={{ marginTop: 10 }}>Submit Answer</button>
// //         </>
// //       ) : (
// //         <>
// //           <h2>Quiz Completed!</h2>
// //           <p>{`${t('yourScore')} ${score} ${t('scoreOutOf')} ${quizQuestions.length}`}</p>
// //           <button onClick={() => setShowScore(false) /* Restart quiz */}>Restart Quiz</button>
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default QuizPage;




import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Avatar from './Avatar';
import LoadingSpinner from './LoadingSpinner';

const QuizPage = () => {
  const { t, i18n } = useTranslation();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question

  useEffect(() => {
    loadQuiz();
  }, [i18n.language]);

  // Timer effect
  useEffect(() => {
    let timer;
    if (quizStarted && !showScore && !showFeedback && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showFeedback) {
      handleSubmitAnswer();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, showScore, showFeedback]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/data/quiz_${i18n.language}.json`);
      const data = await response.json();
      setQuestions(data);
    } catch (error) {
      console.error('Error loading quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer('');
    setShowFeedback(false);
    setAnsweredQuestions([]);
    setTimeLeft(30);
  };

  const handleAnswerSelect = (answer) => {
    if (!showFeedback) {
      setSelectedAnswer(answer);
    }
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer && timeLeft > 0) return;
    
    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct;
    
    if (isCorrect) {
      setScore(score + 1);
    }

    // Store answered question
    setAnsweredQuestions([...answeredQuestions, {
      question: currentQuestion.question,
      selected: selectedAnswer || 'No Answer',
      correct: currentQuestion.correct,
      isCorrect
    }]);

    setShowFeedback(true);
    
    // Auto-proceed to next question after 2 seconds
    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer('');
        setShowFeedback(false);
        setTimeLeft(30);
      } else {
        finishQuiz();
      }
    }, 2000);
  };

  const finishQuiz = () => {
    const finalScore = score + (selectedAnswer === questions[currentIndex]?.correct ? 1 : 0);
    setShowScore(true);
    
    // Save quiz results
    const quizResult = {
      id: `quiz_${Date.now()}`,
      score: finalScore,
      total: questions.length,
      accuracy: Math.round((finalScore / questions.length) * 100),
      date: new Date().toISOString(),
      answers: answeredQuestions
    };
    
    const completedQuizzes = JSON.parse(localStorage.getItem('completedQuizzes')) || [];
    completedQuizzes.push(quizResult);
    localStorage.setItem('completedQuizzes', JSON.stringify(completedQuizzes));
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setShowScore(false);
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setAnsweredQuestions([]);
    setTimeLeft(30);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return { message: t('excellent'), emoji: '🎉', color: '#27ae60' };
    if (percentage >= 60) return { message: t('good'), emoji: '👍', color: '#f39c12' };
    return { message: t('needImprovement'), emoji: '📚', color: '#e74c3c' };
  };

  if (loading) {
    return <LoadingSpinner message={t('loading')} />;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Avatar 
        isTeaching={true}
        message={quizStarted ? `Question ${currentIndex + 1}` : t('quiz')}
      />

      {!quizStarted ? (
        <div style={{
          background: 'white',
          padding: '50px 40px',
          borderRadius: '25px',
          textAlign: 'center',
          boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎯</div>
          <h2 style={{ marginBottom: '20px', fontSize: '28px' }}>
            {t('quiz')} Challenge!
          </h2>
          <p style={{ marginBottom: '30px', fontSize: '18px', opacity: 0.9 }}>
            Test your knowledge with {questions.length} exciting questions!
            <br />Each question has 30 seconds timer ⏰
          </p>
          <button
            onClick={startQuiz}
            style={{
              padding: '18px 40px',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '15px',
              fontSize: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 12px 25px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            }}
          >
            🚀 {t('startQuiz')}
          </button>
        </div>
      ) : !showScore ? (
        <div style={{
          background: 'white',
          borderRadius: '25px',
          overflow: 'hidden',
          boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
        }}>
          {/* Progress Bar */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: timeLeft <= 10 ? '#ff6b6b' : 'white'
              }}>
                ⏰ {timeLeft}s
              </span>
            </div>
            
            <div style={{
              background: 'rgba(255,255,255,0.3)',
              height: '10px',
              borderRadius: '5px',
              overflow: 'hidden'
            }}>
              <div style={{
                background: 'white',
                height: '100%',
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
                borderRadius: '5px',
                transition: 'width 0.5s ease'
              }} />
            </div>
          </div>

          {/* Question */}
          <div style={{ padding: '40px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
              padding: '30px',
              borderRadius: '15px',
              marginBottom: '30px',
              border: '2px solid #dee2e6'
            }}>
              <h3 style={{
                fontSize: '22px',
                marginBottom: '0',
                color: '#333',
                textAlign: 'center',
                lineHeight: '1.5'
              }}>
                {questions[currentIndex]?.question}
              </h3>
            </div>

            {/* Options */}
            <div style={{
              display: 'grid',
              gap: '15px',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              marginBottom: '30px'
            }}>
              {questions[currentIndex]?.options.map((option, idx) => {
                const optionLabels = ['A', 'B', 'C', 'D'];
                let backgroundColor = 'white';
                let borderColor = '#ddd';
                let color = '#333';

                if (showFeedback) {
                  if (option === questions[currentIndex].correct) {
                    backgroundColor = '#d4edda';
                    borderColor = '#27ae60';
                    color = '#27ae60';
                  } else if (selectedAnswer === option && option !== questions[currentIndex].correct) {
                    backgroundColor = '#f8d7da';
                    borderColor = '#e74c3c';
                    color = '#e74c3c';
                  }
                } else if (selectedAnswer === option) {
                  backgroundColor = '#e3f2fd';
                  borderColor = '#2196F3';
                  color = '#2196F3';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showFeedback}
                    style={{
                      padding: '20px',
                      fontSize: '16px',
                      borderRadius: '12px',
                      border: `3px solid ${borderColor}`,
                      background: backgroundColor,
                      color: color,
                      cursor: showFeedback ? 'default' : 'pointer',
                      fontWeight: 'bold',
                      textAlign: 'left',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      minHeight: '80px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    onMouseOver={(e) => {
                      if (!showFeedback && selectedAnswer !== option) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!showFeedback) {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }
                    }}
                  >
                    <span style={{
                      background: borderColor,
                      color: 'white',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '15px',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}>
                      {optionLabels[idx]}
                    </span>
                    {option}
                    
                    {showFeedback && option === questions[currentIndex].correct && (
                      <span style={{
                        position: 'absolute',
                        right: '15px',
                        fontSize: '24px'
                      }}>
                        ✅
                      </span>
                    )}
                    
                    {showFeedback && selectedAnswer === option && option !== questions[currentIndex].correct && (
                      <span style={{
                        position: 'absolute',
                        right: '15px',
                        fontSize: '24px'
                      }}>
                        ❌
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div style={{
                textAlign: 'center',
                padding: '20px',
                background: selectedAnswer === questions[currentIndex].correct 
                  ? 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)'
                  : 'linear-gradient(135deg, #f8d7da 0%, #f1b0b7 100%)',
                borderRadius: '12px',
                marginBottom: '20px',
                border: `2px solid ${selectedAnswer === questions[currentIndex].correct ? '#27ae60' : '#e74c3c'}`
              }}>
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>
                  {selectedAnswer === questions[currentIndex].correct ? '🎉' : '😔'}
                </div>
                <h4 style={{
                  color: selectedAnswer === questions[currentIndex].correct ? '#27ae60' : '#e74c3c',
                  margin: 0
                }}>
                  {selectedAnswer === questions[currentIndex].correct ? t('correct') : t('incorrect')}
                </h4>
              </div>
            )}

            {/* Submit Button */}
            {!showFeedback && (
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={handleSubmitAnswer}
                  disabled={!selectedAnswer}
                  style={{
                    padding: '15px 30px',
                    background: selectedAnswer 
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : '#ccc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: selectedAnswer ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {currentIndex === questions.length - 1 ? 'Finish Quiz' : t('nextQuestion')}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{
          background: 'white',
          padding: '50px',
          borderRadius: '25px',
          textAlign: 'center',
          boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
        }}>
          {(() => {
            const scoreInfo = getScoreMessage();
            return (
              <>
                <div style={{ fontSize: '100px', marginBottom: '20px' }}>
                  {scoreInfo.emoji}
                </div>
                <h2 style={{ 
                  color: scoreInfo.color, 
                  marginBottom: '20px',
                  fontSize: '32px'
                }}>
                  {t('quizComplete')}
                </h2>
                <div style={{
                  background: `linear-gradient(135deg, ${scoreInfo.color}15 0%, ${scoreInfo.color}25 100%)`,
                  border: `2px solid ${scoreInfo.color}`,
                  borderRadius: '15px',
                  padding: '30px',
                  marginBottom: '30px'
                }}>
                  <p style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    color: scoreInfo.color,
                    marginBottom: '10px'
                  }}>
                    {t('yourScore')}: {score}/{questions.length}
                  </p>
                  <p style={{ 
                    fontSize: '20px', 
                    color: '#666',
                    marginBottom: '15px'
                  }}>
                    {t('accuracy')}: {Math.round((score / questions.length) * 100)}%
                  </p>
                  <p style={{ 
                    fontSize: '18px',
                    color: scoreInfo.color,
                    fontWeight: 'bold',
                    margin: 0
                  }}>
                    {scoreInfo.message}
                  </p>
                </div>
                
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={resetQuiz}
                    style={{
                      padding: '15px 30px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    🔄 {t('tryAgain')}
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default QuizPage;

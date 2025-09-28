import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';
import VoiceInstruction from './VoiceInstruction';
import LoadingSpinner from './LoadingSpinner';

const LessonsPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isReading, setIsReading] = useState(false);

  useEffect(() => {
    loadLessons();
    loadProgress();
  }, [i18n.language]);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/data/lessons_${i18n.language}.json`);
      const data = await response.json();
      setLessons(data);
    } catch (error) {
      console.error('Error loading lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProgress = () => {
    const completed = JSON.parse(localStorage.getItem('completedLessons')) || [];
    setCompletedLessons(completed);
  };

  const markLessonComplete = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      const newCompleted = [...completedLessons, lessonId];
      setCompletedLessons(newCompleted);
      localStorage.setItem('completedLessons', JSON.stringify(newCompleted));
    }
  };

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
    markLessonComplete(lesson.id);
  };

  const handleReadAloud = () => {
    if (selectedLesson) {
      setIsReading(!isReading);
    }
  };

  const getLessonIcon = (chapterNumber) => {
    const icons = ['📖', '🔢', '🧪', '🌍', '🎨', '💻', '🎵', '⚽', '🍎', '🚀'];
    return icons[chapterNumber - 1] || '📚';
  };

  const getProgressColor = (completed, total) => {
    const percentage = (completed / total) * 100;
    if (percentage >= 80) return '#27ae60';
    if (percentage >= 50) return '#f39c12';
    return '#e74c3c';
  };

  if (loading) {
    return <LoadingSpinner message={t('loading')} />;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <Avatar 
        isTeaching={true}
        message={selectedLesson ? `Teaching ${selectedLesson.title}` : t('lessons')}
      />
      
      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '20px',
        marginBottom: '25px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h2 style={{
          color: '#333',
          marginBottom: '20px',
          fontSize: '28px',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          📚 {t('lessons')}
        </h2>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', color: '#667eea', fontWeight: 'bold' }}>
              {completedLessons.length}/{lessons.length}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              {t('lessonsCompleted')}
            </div>
          </div>
          <div style={{
            width: '150px',
            height: '8px',
            background: '#f0f0f0',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(completedLessons.length / lessons.length) * 100}%`,
              height: '100%',
              background: getProgressColor(completedLessons.length, lessons.length),
              borderRadius: '4px',
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>
      </div>

      {!selectedLesson ? (
        <div style={{
          display: 'grid',
          gap: '20px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
        }}>
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => handleLessonClick(lesson)}
              style={{
                padding: '25px',
                background: completedLessons.includes(lesson.id) 
                  ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '20px',
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
              }}
            >
              {completedLessons.includes(lesson.id) && (
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  fontSize: '30px',
                  animation: 'bounce 2s infinite'
                }}>
                  ✅
                </div>
              )}
              
              <div style={{
                fontSize: '50px',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                {getLessonIcon(lesson.id)}
              </div>
              
              <h3 style={{
                margin: '0 0 15px 0',
                fontSize: '22px',
                fontWeight: 'bold'
              }}>
                {t('chapter')} {lesson.id}: {lesson.title}
              </h3>
              
              <p style={{
                margin: 0,
                opacity: 0.9,
                fontSize: '16px',
                lineHeight: '1.5'
              }}>
                {lesson.text.substring(0, 120)}...
              </p>
              
              <div style={{
                position: 'absolute',
                bottom: '-50px',
                right: '-50px',
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%'
              }} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '25px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
          position: 'relative'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '30px'
          }}>
            <div style={{ fontSize: '60px', marginBottom: '15px' }}>
              {getLessonIcon(selectedLesson.id)}
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '20px',
              fontSize: '26px'
            }}>
              {t('chapter')} {selectedLesson.id}: {selectedLesson.title}
            </h3>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '25px',
            border: '1px solid #dee2e6'
          }}>
            <p style={{ 
              fontSize: '18px',
              lineHeight: '1.8',
              color: '#333',
              margin: 0,
              textAlign: 'justify'
            }}>
              {selectedLesson.text}
            </p>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <button
              onClick={handleReadAloud}
              style={{
                padding: '12px 25px',
                background: isReading 
                  ? 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)'
                  : 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              {isReading ? '🔇 ' + t('stopReading') : '🔊 ' + t('readAloud')}
            </button>
            
            <button
              onClick={() => navigate('/quiz')}
              style={{
                padding: '12px 25px',
                background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              🎯 {t('startQuiz')}
            </button>
          </div>

          <button
            onClick={() => setSelectedLesson(null)}
            style={{
              padding: '12px 25px',
              background: 'linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              display: 'block',
              margin: '0 auto',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            ← {t('backToHome')}
          </button>

          {isReading && (
            <VoiceInstruction 
              text={selectedLesson.text} 
              language={i18n.language} 
              autoPlay={true} 
            />
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default LessonsPage;


// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import VoiceInstruction from './VoiceInstruction';

// const LessonsPage = () => {
//   const { t } = useTranslation();
//   const { lessonId } = useParams();
//   const navigate = useNavigate();

//   // Mock one lesson demo for chapter 1 or all lessons overview if no lesson selected
//   const demoLessons = [
//     {
//       id: 1,
//       title: 'Introduction to Learning',
//       text: 'This lesson introduces concepts about learning. It helps you understand how to study effectively.',
//       questions: [
//         {
//           question: "What is important for effective learning?",
//           options: ["Practice", "Watching TV", "Sleeping", "Eating"],
//           correct: "Practice"
//         },
//         {
//           question: "Learning helps to build your:",
//           options: ["Skills", "TV", "Video games", "Sleep"],
//           correct: "Skills"
//         }
//       ]
//     }
//     // Add more lessons here later
//   ];

//   const [currentLesson, setCurrentLesson] = useState(null);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [showQuiz, setShowQuiz] = useState(false);
//   const [score, setScore] = useState(0);
//   const [selectedAnswer, setSelectedAnswer] = useState('');
//   const [showScore, setShowScore] = useState(false);

//   useEffect(() => {
//     if (lessonId) {
//       const lesson = demoLessons.find(l => l.id.toString() === lessonId);
//       setCurrentLesson(lesson);
//       setShowQuiz(false);
//       setShowScore(false);
//       setScore(0);
//       setSelectedAnswer('');
//       setCurrentQuestionIndex(0);
//     }
//   }, [lessonId]);

//   if (!lessonId) {
//     // Show lesson list overview
//     return (
//       <div style={{ padding: 20, maxWidth: 700, margin: '0 auto' }}>
//         <h1>{t('lessons')}</h1>
//         <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
//           {demoLessons.map(lesson => (
//             <li key={lesson.id} style={{ padding: '10px 0' }}>
//               <button onClick={() => navigate(`/lessons/${lesson.id}`)} 
//                 style={{
//                   cursor: 'pointer', padding: '10px 20px',
//                   fontWeight: 'bold', fontSize: '16px',
//                   borderRadius: '8px', border: '1px solid #667eea',
//                   backgroundColor: '#e0e7ff'
//                 }}>
//                 {lesson.title}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     );
//   }

//   const handleAnswer = () => {
//     if (selectedAnswer === '') return;
//     if (selectedAnswer === currentLesson.questions[currentQuestionIndex].correct) {
//       setScore(score + 1);
//     }
//     if (currentQuestionIndex + 1 < currentLesson.questions.length) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//       setSelectedAnswer('');
//     } else {
//       setShowScore(true);
//     }
//   };

//   return (
//     <div style={{ padding: 20, maxWidth: 700, margin: '0 auto' }}>
//       <h1>{currentLesson.title}</h1>
//       <p>{currentLesson.text}</p>
//       {!showScore && (
//         <>
//           <h2>Quiz</h2>
//           <p>Answer the following questions to test your understanding.</p>

//           <div style={{ marginTop: 10 }}>
//             <p><strong>{currentLesson.questions[currentQuestionIndex].question}</strong></p>
//             {currentLesson.questions[currentQuestionIndex].options.map((opt, i) => (
//               <div key={i}>
//                 <input
//                   type="radio"
//                   id={`option-${i}`}
//                   checked={selectedAnswer === opt}
//                   onChange={() => setSelectedAnswer(opt)}
//                   name="quiz-option"
//                 />
//                 <label htmlFor={`option-${i}`}>{opt}</label>
//               </div>
//             ))}
//           </div>

//           <button onClick={handleAnswer} style={{ marginTop: 20 }}>
//             Submit Answer
//           </button>
//         </>
//       )}

//       {showScore && (
//         <div>
//           <h2>Quiz Completed!</h2>
//           <p>{`Your score is ${score} out of ${currentLesson.questions.length}`}</p>
//           <button onClick={() => navigate('/lessons')}>Back to Lessons</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LessonsPage;

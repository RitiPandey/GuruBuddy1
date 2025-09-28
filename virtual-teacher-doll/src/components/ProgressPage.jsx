// // import React, { useState, useEffect } from 'react';
// // import { useTranslation } from 'react-i18next';
// // import Avatar from './Avatar';

// // const ProgressPage = () => {
// //   const { t, i18n } = useTranslation();
// //   const [completedLessons, setCompletedLessons] = useState([]);
// //   const [completedQuizzes, setCompletedQuizzes] = useState([]);
// //   const [totalLessons, setTotalLessons] = useState(0);
// //   const [overallStats, setOverallStats] = useState({
// //     totalScore: 0,
// //     totalPossible: 0,
// //     averageAccuracy: 0,
// //     studyTime: 0
// //   });

// //   useEffect(() => {
// //     loadProgressData();
// //   }, [i18n.language]);

// //   const loadProgressData = async () => {
// //     // Load lessons progress
// //     const lessons = JSON.parse(localStorage.getItem('completedLessons')) || [];
// //     const quizzes = JSON.parse(localStorage.getItem('completedQuizzes')) || [];
    
// //     setCompletedLessons(lessons);
// //     setCompletedQuizzes(quizzes);

// //     // Load total lessons count
// //     try {
// //       const response = await fetch(`/data/lessons_${i18n.language}.json`);
// //       const lessonsData = await response.json();
// //       setTotalLessons(lessonsData.length);
// //     } catch (error) {
// //       console.error('Error loading lessons count:', error);
// //     }

// //     // Calculate overall stats
// //     const totalScore = quizzes.reduce((sum, quiz) => sum + quiz.score, 0);
// //     const totalPossible = quizzes.reduce((sum, quiz) => sum + quiz.total, 0);
// //     const averageAccuracy = totalPossible > 0 ? (totalScore / totalPossible) * 100 : 0;
    
// //     setOverallStats({
// //       totalScore,
// //       totalPossible,
// //       averageAccuracy,
// //       studyTime: lessons.length + quizzes.length // Simplified study time calculation
// //     });
// //   };

// //   const getProgressColor = (percentage) => {
// //     if (percentage >= 80) return '#27ae60';
// //     if (percentage >= 60) return '#f39c12';
// //     if (percentage >= 40) return '#e67e22';
// //     return '#e74c3c';
// //   };

// //   const getGradeLevel = () => {
// //     if (overallStats.averageAccuracy >= 90) return { grade: 'A+', color: '#27ae60', emoji: '🏆' };
// //     if (overallStats.averageAccuracy >= 80) return { grade: 'A', color: '#2ecc71', emoji: '🥇' };
// //     if (overallStats.averageAccuracy >= 70) return { grade: 'B', color: '#f39c12', emoji: '🥈' };
// //     if (overallStats.averageAccuracy >= 60) return { grade: 'C', color: '#e67e22', emoji: '🥉' };
// //     return { grade: 'D', color: '#e74c3c', emoji: '📚' };
// //   };

// //   const ProgressCard = ({ title, completed, total, color, icon, showPercentage = true }) => {
// //     const percentage = total > 0 ? (completed / total) * 100 : 0;
    
// //     return (
// //       <div style={{
// //         background: 'white',
// //         borderRadius: '20px',
// //         padding: '25px',
// //         boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
// //         border: `3px solid ${color}`,
// //         textAlign: 'center',
// //         position: 'relative',
// //         overflow: 'hidden'
// //       }}>
// //         <div style={{
// //           position: 'absolute',
// //           top: '-50px',
// //           right: '-50px',
// //           width: '100px',
// //           height: '100px',
// //           background: `${color}15`,
// //           borderRadius: '50%'
// //         }} />
        
// //         <div style={{ fontSize: '50px', marginBottom: '15px' }}>{icon}</div>
// //         <h3 style={{ color: color, marginBottom: '15px', fontSize: '20px' }}>{title}</h3>
        
// //         <div style={{
// //           fontSize: '32px',
// //           fontWeight: 'bold',
// //           color: '#333',
// //           marginBottom: '15px'
// //         }}>
// //           {completed} / {total}
// //         </div>
        
// //         {showPercentage && (
// //           <div style={{
// //             background: '#f8f9fa',
// //             height: '12px',
// //             borderRadius: '6px',
// //             margin: '15px 0',
// //             overflow: 'hidden'
// //           }}>
// //             <div style={{
// //               background: `linear-gradient(90deg, ${color}, ${color}dd)`,
// //               height: '100%',
// //               width: `${percentage}%`,
// //               borderRadius: '6px',
// //               transition: 'width 0.8s ease'
// //             }} />
// //           </div>
// //         )}
        
// //         <p style={{ 
// //           color: color, 
// //           margin: 0, 
// //           fontWeight: 'bold',
// //           fontSize: '16px'
// //         }}>
// //           {showPercentage ? `${Math.round(percentage)}% Complete` : ''}
// //         </p>
// //       </div>
// //     );
// //   };

// //   const gradeInfo = getGradeLevel();

// //   return (
// //     <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
// //       <Avatar 
// //         isTeaching={true}
// //         message={t('progressTitle')}
// //       />
      
// //       {/* Overall Grade */}
// //       <div style={{
// //         background: `linear-gradient(135deg, ${gradeInfo.color}15 0%, ${gradeInfo.color}25 100%)`,
// //         border: `3px solid ${gradeInfo.color}`,
// //         borderRadius: '25px',
// //         padding: '30px',
// //         textAlign: 'center',
// //         marginBottom: '30px',
// //         boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
// //       }}>
// //         <div style={{ fontSize: '80px', marginBottom: '15px' }}>
// //           {gradeInfo.emoji}
// //         </div>
// //         <h2 style={{
// //           color: gradeInfo.color,
// //           marginBottom: '10px',
// //           fontSize: '36px'
// //         }}>
// //           Grade: {gradeInfo.grade}
// //         </h2>
// //         <p style={{
// //           fontSize: '20px',
// //           color: '#666',
// //           margin: 0
// //         }}>
// //           Overall Accuracy: {overallStats.averageAccuracy.toFixed(1)}%
// //         </p>
// //       </div>

// //       {/* Progress Cards */}
// //       <div style={{
// //         display: 'grid',
// //         gap: '25px',
// //         gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
// //         marginBottom: '30px'
// //       }}>
// //         <ProgressCard
// //           title={t('lessons')}
// //           completed={completedLessons.length}
// //           total={totalLessons}
// //           color="#667eea"
// //           icon="📚"
// //         />
        
// //         <ProgressCard
// //           title={t('quiz')}
// //           completed={completedQuizzes.length}
// //           total={10}
// //           color="#11998e"
// //           icon="🎯"
// //         />
        
// //         <ProgressCard
// //           title={t('totalScore')}
// //           completed={overallStats.totalScore}
// //           total={overallStats.totalPossible || 1}
// //           color="#e74c3c"
// //           icon="⭐"
// //         />
// //       </div>

// //       {/* Detailed Statistics */}
// //       <div style={{
// //         display: 'grid',
// //         gap: '20px',
// //         gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
// //         marginBottom: '30px'
// //       }}>
// //         <div style={{
// //           background: 'white',
// //           padding: '25px',
// //           borderRadius: '15px',
// //           textAlign: 'center',
// //           boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
// //           border: '2px solid #3498db'
// //         }}>
// //           <div style={{ fontSize: '40px', marginBottom: '10px' }}>📊</div>
// //           <h4 style={{ color: '#3498db', marginBottom: '10px' }}>Study Sessions</h4>
// //           <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', margin: 0 }}>
// //             {overallStats.studyTime}
// //           </p>
// //         </div>

// //         <div style={{
// //           background: 'white',
// //           padding: '25px',
// //           borderRadius: '15px',
// //           textAlign: 'center',
// //           boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
// //           border: '2px solid #9b59b6'
// //         }}>
// //           <div style={{ fontSize: '40px', marginBottom: '10px' }}>🎖️</div>
// //           <h4 style={{ color: '#9b59b6', marginBottom: '10px' }}>Achievement Level</h4>
// //           <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', margin: 0 }}>
// //             {completedLessons.length < 2 ? 'Beginner' : 
// //              completedLessons.length < 5 ? 'Intermediate' : 'Advanced'}
// //           </p>
// //         </div>

// //         <div style={{
// //           background: 'white',
// //           padding: '25px',
// //           borderRadius: '15px',
// //           textAlign: 'center',
// //           boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
// //           border: '2px solid #1abc9c'
// //         }}>
// //           <div style={{ fontSize: '40px', marginBottom: '10px' }}>⚡</div>
// //           <h4 style={{ color: '#1abc9c', marginBottom: '10px' }}>Learning Streak</h4>
// //           <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', margin: 0 }}>
// //             {Math.min(completedLessons.length, 7)} days
// //           </p>
// //         </div>
// //       </div>

// //       {/* Recent Quiz Performance */}
// //       {completedQuizzes.length > 0 && (
// //         <div style={{
// //           background: 'white',
// //           padding: '30px',
// //           borderRadius: '20px',
// //           boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
// //           marginBottom: '30px'
// //         }}>
// //           <h3 style={{
// //             color: '#333',
// //             marginBottom: '25px',
// //             fontSize: '24px',
// //             textAlign: 'center'
// //           }}>
// //             📋 Recent Quiz Performance
// //           </h3>
          
// //           <div style={{ display: 'grid', gap: '15px' }}>
// //             {completedQuizzes.slice(-5).reverse().map((quiz, index) => {
// //               const accuracy = Math.round((quiz.score / quiz.total) * 100);
// //               const color = getProgressColor(accuracy);
              
// //               return (
// //                 <div key={index} style={{
// //                   display: 'flex',
// //                   justifyContent: 'space-between',
// //                   alignItems: 'center',
// //                   padding: '15px 20px',
// //                   background: `${color}10`,
// //                   borderRadius: '12px',
// //                   border: `2px solid ${color}30`
// //                 }}>
// //                   <div>
// //                     <span style={{ fontWeight: 'bold', fontSize: '16px' }}>
// //                       Quiz #{completedQuizzes.length - index}
// //                     </span>
// //                     <br />
// //                     <small style={{ color: '#666' }}>
// //                       {new Date(quiz.date).toLocaleDateString()}
// //                     </small>
// //                   </div>
                  
// //                   <div style={{ textAlign: 'right' }}>
// //                     <span style={{
// //                       fontWeight: 'bold',
// //                       fontSize: '18px',
// //                       color: color
// //                     }}>
// //                       {quiz.score}/{quiz.total}
// //                     </span>
// //                     <br />
// //                     <span style={{
// //                       fontSize: '14px',
// //                       color: color,
// //                       fontWeight: 'bold'
// //                     }}>
// //                       {accuracy}%
// //                     </span>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       )}

// //       {/* Motivational Message */}
// //       <div style={{
// //         background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
// //         padding: '30px',
// //         borderRadius: '20px',
// //         textAlign: 'center',
// //         color: '#fff',
// //         boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
// //       }}>
// //         <div style={{ fontSize: '50px', marginBottom: '15px' }}>🌟</div>
// //         <h3 style={{ marginBottom: '15px', fontSize: '24px' }}>
// //           {t('keepLearning')}
// //         </h3>
// //         <p style={{ fontSize: '16px', margin: 0, opacity: 0.9 }}>
// //           "Education is the most powerful weapon which you can use to change the world." - Nelson Mandela
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProgressPage;




// import React, { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import Avatar from './Avatar';

// const ProgressPage = () => {
//   const { t, i18n } = useTranslation();
//   const [completedLessons, setCompletedLessons] = useState([]);
//   const [completedQuizzes, setCompletedQuizzes] = useState([]);
//   const [totalLessons, setTotalLessons] = useState(0);
//   const [overallStats, setOverallStats] = useState({});

//   useEffect(() => {
//     const loadProgressData = async () => {
//       const lessons = JSON.parse(localStorage.getItem('completedLessons')) || [];
//       const quizzes = JSON.parse(localStorage.getItem('completedQuizzes')) || [];
//       setCompletedLessons(lessons);
//       setCompletedQuizzes(quizzes);

//       try {
//         const res = await fetch(`/data/lessons_${i18n.language}.json`);
//         const data = await res.json();
//         setTotalLessons(data.length);
//       } catch (err) {
//         console.error(err);
//       }

//       const totalScore = quizzes.reduce((a, q) => a + q.score, 0);
//       const totalPossible = quizzes.reduce((a, q) => a + q.total, 0);
//       const averageAccuracy = totalPossible > 0 ? (totalScore / totalPossible) * 100 : 0;

//       setOverallStats({
//         totalScore,
//         totalPossible,
//         averageAccuracy,
//         studyTime: lessons.length + quizzes.length
//       });
//     };

//     loadProgressData();
//   }, [i18n.language]);

//   const ProgressCard = ({ title, completed, total, color, icon }) => {
//     const percentage = total > 0 ? (completed / total) * 100 : 0;
//     return (
//       <div style={{
//         background: 'white',
//         borderRadius: 20,
//         padding: 25,
//         margin: 5,
//         boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
//         border: `3px solid ${color}`,
//         textAlign: 'center',
//         flex: '1 1 30%', 
//         minWidth: '280px'
//       }}>
//         <div style={{ fontSize: 50, marginBottom: 15 }}>{icon}</div>
//         <h3 style={{ color, marginBottom: 15 }}>{title}</h3>
//         <div style={{ fontSize: 32, fontWeight: 'bold', color: '#333' }}>
//           {completed} / {total}
//         </div>
//         <div style={{
//           background: '#f8f9fa',
//           height: 12,
//           borderRadius: 6,
//           margin: '15px 0',
//           overflow: 'hidden'
//         }}>
//           <div style={{
//             background: color, 
//             width: `${percentage}%`, 
//             height: '100%', 
//             borderRadius: 6,
//             transition: 'width 0.4s ease'
//           }} />
//         </div>
//         <p style={{ color: color, margin: 0, fontWeight: 'bold', fontSize: 16 }}>
//           {percentage.toFixed()}% Complete
//         </p>
//       </div>
//     );
//   };

//   return (
//     <div style={{ padding: 20, maxWidth: 1000, margin: 'auto' }}>
//       <Avatar message={t('progressTitle')} isTeaching={true} />

//       <div style={{
//         display: 'flex',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//         gap: '10px'
//       }}>
//         <ProgressCard 
//           title={t('lessons')}
//           completed={completedLessons.length}
//           total={totalLessons}
//           color="#667eea"
//           icon="📚"
//         />
//         <ProgressCard 
//           title={t('quiz')}
//           completed={completedQuizzes.length}
//           total={10}
//           color="#11998e"
//           icon="🎯"
//         />
//         <ProgressCard 
//           title={t('totalScore')}
//           completed={overallStats.totalScore}
//           total={overallStats.totalPossible || 1}
//           color="#e74c3c"
//           icon="⭐"
//         />
//       </div>
//     </div>
//   );
// };

// export default ProgressPage;



import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Avatar from './Avatar';

const ProgressPage = () => {
  const { t, i18n } = useTranslation();
  const [completedLessons, setCompletedLessons] = useState([]);
  const [completedQuizzes, setCompletedQuizzes] = useState([]);
  const [totalLessons, setTotalLessons] = useState(0);
  const [overallStats, setOverallStats] = useState({
    totalScore: 0,
    totalPossible: 0,
    averageAccuracy: 0,
    studyTime: 0
  });

  useEffect(() => {
    loadProgressData();
  }, [i18n.language]);

  const loadProgressData = async () => {
    // Load lessons progress
    const lessons = JSON.parse(localStorage.getItem('completedLessons')) || [];
    const quizzes = JSON.parse(localStorage.getItem('completedQuizzes')) || [];
    
    setCompletedLessons(lessons);
    setCompletedQuizzes(quizzes);

    // Load total lessons count
    try {
      const response = await fetch(`/data/lessons_${i18n.language}.json`);
      const lessonsData = await response.json();
      setTotalLessons(lessonsData.length);
    } catch (error) {
      console.error('Error loading lessons count:', error);
    }

    // Calculate overall stats
    const totalScore = quizzes.reduce((sum, quiz) => sum + quiz.score, 0);
    const totalPossible = quizzes.reduce((sum, quiz) => sum + quiz.total, 0);
    const averageAccuracy = totalPossible > 0 ? (totalScore / totalPossible) * 100 : 0;
    
    setOverallStats({
      totalScore,
      totalPossible,
      averageAccuracy,
      studyTime: lessons.length + quizzes.length // Simplified study time calculation
    });
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#27ae60';
    if (percentage >= 60) return '#f39c12';
    if (percentage >= 40) return '#e67e22';
    return '#e74c3c';
  };

  const getGradeLevel = () => {
    if (overallStats.averageAccuracy >= 90) return { grade: 'A+', color: '#27ae60', emoji: '🏆' };
    if (overallStats.averageAccuracy >= 80) return { grade: 'A', color: '#2ecc71', emoji: '🥇' };
    if (overallStats.averageAccuracy >= 70) return { grade: 'B', color: '#f39c12', emoji: '🥈' };
    if (overallStats.averageAccuracy >= 60) return { grade: 'C', color: '#e67e22', emoji: '🥉' };
    return { grade: 'D', color: '#e74c3c', emoji: '📚' };
  };

  const ProgressCard = ({ title, completed, total, color, icon, showPercentage = true }) => {
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    
    return (
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '25px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
        border: `3px solid ${color}`,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '100px',
          height: '100px',
          background: `${color}15`,
          borderRadius: '50%'
        }} />
        
        <div style={{ fontSize: '50px', marginBottom: '15px' }}>{icon}</div>
        <h3 style={{ color: color, marginBottom: '15px', fontSize: '20px' }}>{title}</h3>
        
        <div style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#333',
          marginBottom: '15px'
        }}>
          {completed} / {total}
        </div>
        
        {showPercentage && (
          <div style={{
            background: '#f8f9fa',
            height: '12px',
            borderRadius: '6px',
            margin: '15px 0',
            overflow: 'hidden'
          }}>
            <div style={{
              background: `linear-gradient(90deg, ${color}, ${color}dd)`,
              height: '100%',
              width: `${percentage}%`,
              borderRadius: '6px',
              transition: 'width 0.8s ease'
            }} />
          </div>
        )}
        
        <p style={{ 
          color: color, 
          margin: 0, 
          fontWeight: 'bold',
          fontSize: '16px'
        }}>
          {showPercentage ? `${Math.round(percentage)}% Complete` : ''}
        </p>
      </div>
    );
  };

  const gradeInfo = getGradeLevel();

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <Avatar 
        isTeaching={true}
        message={t('progressTitle')}
      />
      
      {/* Overall Grade */}
      <div style={{
        background: `linear-gradient(135deg, ${gradeInfo.color}15 0%, ${gradeInfo.color}25 100%)`,
        border: `3px solid ${gradeInfo.color}`,
        borderRadius: '25px',
        padding: '30px',
        textAlign: 'center',
        marginBottom: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '15px' }}>
          {gradeInfo.emoji}
        </div>
        <h2 style={{
          color: gradeInfo.color,
          marginBottom: '10px',
          fontSize: '36px'
        }}>
          Grade: {gradeInfo.grade}
        </h2>
        <p style={{
          fontSize: '20px',
          color: '#666',
          margin: 0
        }}>
          Overall Accuracy: {overallStats.averageAccuracy.toFixed(1)}%
        </p>
      </div>

      {/* Progress Cards */}
      <div style={{
        display: 'grid',
        gap: '25px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        marginBottom: '30px'
      }}>
        <ProgressCard
          title={t('lessons')}
          completed={completedLessons.length}
          total={totalLessons}
          color="#667eea"
          icon="📚"
        />
        
        <ProgressCard
          title={t('quiz')}
          completed={completedQuizzes.length}
          total={10}
          color="#11998e"
          icon="🎯"
        />
        
        <ProgressCard
          title={t('totalScore')}
          completed={overallStats.totalScore}
          total={overallStats.totalPossible || 1}
          color="#e74c3c"
          icon="⭐"
        />
      </div>

      {/* Detailed Statistics */}
      <div style={{
        display: 'grid',
        gap: '20px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '2px solid #3498db'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>📊</div>
          <h4 style={{ color: '#3498db', marginBottom: '10px' }}>Study Sessions</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', margin: 0 }}>
            {overallStats.studyTime}
          </p>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '2px solid #9b59b6'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>🎖️</div>
          <h4 style={{ color: '#9b59b6', marginBottom: '10px' }}>Achievement Level</h4>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', margin: 0 }}>
            {completedLessons.length < 2 ? 'Beginner' : 
             completedLessons.length < 5 ? 'Intermediate' : 'Advanced'}
          </p>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '2px solid #1abc9c'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>⚡</div>
          <h4 style={{ color: '#1abc9c', marginBottom: '10px' }}>Learning Streak</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', margin: 0 }}>
            {Math.min(completedLessons.length, 7)} days
          </p>
        </div>
      </div>

      {/* Recent Quiz Performance */}
      {completedQuizzes.length > 0 && (
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '20px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <h3 style={{
            color: '#333',
            marginBottom: '25px',
            fontSize: '24px',
            textAlign: 'center'
          }}>
            📋 Recent Quiz Performance
          </h3>
          
          <div style={{ display: 'grid', gap: '15px' }}>
            {completedQuizzes.slice(-5).reverse().map((quiz, index) => {
              const accuracy = Math.round((quiz.score / quiz.total) * 100);
              const color = getProgressColor(accuracy);
              
              return (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px 20px',
                  background: `${color}10`,
                  borderRadius: '12px',
                  border: `2px solid ${color}30`
                }}>
                  <div>
                    <span style={{ fontWeight: 'bold', fontSize: '16px' }}>
                      Quiz #{completedQuizzes.length - index}
                    </span>
                    <br />
                    <small style={{ color: '#666' }}>
                      {new Date(quiz.date).toLocaleDateString()}
                    </small>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      fontWeight: 'bold',
                      fontSize: '18px',
                      color: color
                    }}>
                      {quiz.score}/{quiz.total}
                    </span>
                    <br />
                    <span style={{
                      fontSize: '14px',
                      color: color,
                      fontWeight: 'bold'
                    }}>
                      {accuracy}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Motivational Message */}
      <div style={{
        background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        padding: '30px',
        borderRadius: '20px',
        textAlign: 'center',
        color: '#fff',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '50px', marginBottom: '15px' }}>🌟</div>
        <h3 style={{ marginBottom: '15px', fontSize: '24px' }}>
          {t('keepLearning')}
        </h3>
        <p style={{ fontSize: '16px', margin: 0, opacity: 0.9 }}>
          "Education is the most powerful weapon which you can use to change the world." - Nelson Mandela
        </p>
      </div>
    </div>
  );
};

export default ProgressPage;

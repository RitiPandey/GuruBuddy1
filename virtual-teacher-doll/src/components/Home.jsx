// // // import React from 'react';
// // // import { useTranslation } from 'react-i18next';
// // // import Avatar from './Avatar';
// // // import LanguageSwitcher from './LanguageSwitcher';

// // // const Home = () => {
// // //   const { t } = useTranslation();

// // //   return (
// // //     <div style={{
// // //       textAlign: 'center',
// // //       padding: '20px'
// // //     }}>
// // //       <h1 style={{
// // //         fontSize: '32px',
// // //         margin: '20px 0',
// // //         background: 'linear-gradient(45deg, #667eea, #764ba2)',
// // //         WebkitBackgroundClip: 'text',
// // //         WebkitTextFillColor: 'transparent',
// // //         fontWeight: 'bold'
// // //       }}>
// // //         {t('welcome')}
// // //       </h1>
      
// // //       <LanguageSwitcher />
// // //       <Avatar page="home" />
      
// // //       <div style={{
// // //         background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
// // //         padding: '20px',
// // //         borderRadius: '15px',
// // //         margin: '20px 0',
// // //         boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
// // //       }}>
// // //         <h3 style={{ color: '#333', marginBottom: '15px' }}>
// // //           🎓 Interactive Learning Features:
// // //         </h3>
// // //         <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '15px' }}>
// // //           <div style={{ textAlign: 'center', minWidth: '150px' }}>
// // //             <div style={{ fontSize: '30px' }}>📚</div>
// // //             <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Interactive Lessons</p>
// // //           </div>
// // //           <div style={{ textAlign: 'center', minWidth: '150px' }}>
// // //             <div style={{ fontSize: '30px' }}>🎯</div>
// // //             <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Fun Quizzes</p>
// // //           </div>
// // //           <div style={{ textAlign: 'center', minWidth: '150px' }}>
// // //             <div style={{ fontSize: '30px' }}>📊</div>
// // //             <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Progress Tracking</p>
// // //           </div>
// // //           <div style={{ textAlign: 'center', minWidth: '150px' }}>
// // //             <div style={{ fontSize: '30px' }}>🔊</div>
// // //             <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Voice Instructions</p>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Home;


// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import LanguageSwitcher from './LanguageSwitcher';
// // import { useTranslation } from 'react-i18next';

// // const Home = () => {
// //   const navigate = useNavigate();
// //   const { t } = useTranslation();

// //   const handleStart = () => {
// //     navigate('/teacher');
// //   };

// //   return (
// //     <div style={{ textAlign: 'center', padding: '30px' }}>
// //       <h1 style={{ 
// //         fontWeight: 'bold',
// //         fontSize: '2.8rem',
// //         background: 'linear-gradient(45deg, #667eea, #764ba2)',
// //         WebkitBackgroundClip: 'text',
// //         WebkitTextFillColor: 'transparent',
// //         marginBottom: '30px',
// //       }}>
// //         {t('welcome')}
// //       </h1>

// //       <LanguageSwitcher />

// //       <button 
// //         style={{
// //           fontSize: '20px',
// //           padding: '15px 40px',
// //           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
// //           color: '#fff',
// //           border: 'none',
// //           borderRadius: '12px',
// //           cursor: 'pointer',
// //           boxShadow: '0 6px 20px rgba(0,0,0,0.25)'
// //         }}
// //         onClick={handleStart}
// //       >{t('clickToStart')}</button>
// //     </div>
// //   );
// // };

// // export default Home;


// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';

// const resources = {
//   en: {
//     translation: {
//       welcome: "Welcome to Virtual Teacher Doll!",
//       selectLanguage: "Select Language",
//       avatarGreeting: "Hello Students! Click me to start!",
//       clickToStart: "Click me to start learning!",
//       startStudyMessage: "Hello students! Let's start studying!",
//       startLearning: "Start Learning",
//       lessons: "Lessons",
//       quiz: "Quiz",
//       progress: "Progress",
//       home: "Home",
//       interactiveLearningFeatures: "Interactive Learning Features:",
//       interactiveLessons: "Interactive Lessons",
//       funQuizzes: "Fun Quizzes", 
//       progressTracking: "Progress Tracking",
//       voiceInstructions: "Voice Instructions"
//     }
//   },
//   hi: {
//     translation: {
//       welcome: "[translate:वर्चुअल टीचर डॉल में आपका स्वागत है!]",
//       selectLanguage: "[translate:भाषा चुनें]",
//       avatarGreeting: "[translate:नमस्ते छात्रों! शुरू करने के लिए मुझे क्लिक करें!]",
//       clickToStart: "[translate:सीखना शुरू करने के लिए मुझे क्लिक करें!]",
//       startStudyMessage: "[translate:नमस्ते छात्रों! चलो पढ़ाई शुरू करते हैं!]",
//       startLearning: "[translate:सीखना शुरू करें]",
//       lessons: "[translate:पाठ]",
//       quiz: "[translate:प्रश्नोत्तरी]", 
//       progress: "[translate:प्रगति]",
//       home: "[translate:होम]",
//       interactiveLearningFeatures: "[translate:इंटरैक्टिव सीखने की सुविधाएं:]",
//       interactiveLessons: "[translate:इंटरैक्टिव पाठ]",
//       funQuizzes: "[translate:मजेदार प्रश्नोत्तरी]",
//       progressTracking: "[translate:प्रगति ट्रैकिंग]", 
//       voiceInstructions: "[translate:आवाज निर्देश]"
//     }
//   }
// };

// i18n.use(initReactI18next).init({
//   resources,
//   lng: 'en',
//   fallbackLng: 'en',
//   interpolation: { escapeValue: false }
// });

// export default i18n;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';
import Avatar from './Avatar';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleStartLearning = () => {
    navigate('/teacher');
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '20px',
      minHeight: '100vh'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '25px',
        padding: '40px',
        margin: '20px auto',
        maxWidth: '900px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{
          fontSize: '42px',
          margin: '20px 0 30px 0',
          background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4)',
          backgroundSize: '400% 400%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold',
          animation: 'rainbow 3s ease-in-out infinite',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          {t('welcome')}
        </h1>

        <style jsx>{`
          @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
        `}</style>
        
        <LanguageSwitcher />
        <Avatar page="home" />

        <button
          onClick={handleStartLearning}
          style={{
            fontSize: '24px',
            padding: '20px 50px',
            margin: '30px 0',
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
            animation: 'pulse 2s infinite'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-5px) scale(1.05)';
            e.target.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.6)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.4)';
          }}
        >
          ✨ {t('startLearning')} ✨
        </button>

        <div style={{
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          padding: '30px',
          borderRadius: '20px',
          margin: '30px 0',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          border: '2px solid rgba(255,255,255,0.5)'
        }}>
          <h3 style={{ 
            color: '#333', 
            marginBottom: '25px',
            fontSize: '26px',
            fontWeight: 'bold'
          }}>
            🎓 {t('interactiveLearningFeatures')}
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '25px'
          }}>
            {[
              { icon: '📚', text: t('interactiveLessons'), color: '#667eea' },
              { icon: '🎯', text: t('funQuizzes'), color: '#11998e' },
              { icon: '📊', text: t('progressTracking'), color: '#e74c3c' },
              { icon: '🔊', text: t('voiceInstructions'), color: '#9b59b6' }
            ].map((item, index) => (
              <div key={index} style={{ 
                textAlign: 'center',
                padding: '25px 15px',
                background: 'white',
                borderRadius: '15px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: `3px solid ${item.color}20`
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
              }}
              >
                <div style={{ 
                  fontSize: '50px', 
                  marginBottom: '15px',
                  animation: 'bounce 2s infinite'
                }}>
                  {item.icon}
                </div>
                <p style={{ 
                  margin: 0, 
                  fontWeight: 'bold', 
                  color: item.color,
                  fontSize: '18px'
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

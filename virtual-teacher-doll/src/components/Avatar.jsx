// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import VoiceInstruction from './VoiceInstruction';

// const Avatar = ({ onClick, isTeaching = false, message = '' }) => {
//   const { t, i18n } = useTranslation();
//   const [isClicked, setIsClicked] = useState(false);
//   const [currentMessage, setCurrentMessage] = useState('');
//   const [isAnimating, setIsAnimating] = useState(false);

//   useEffect(() => {
//     if (message) {
//       setCurrentMessage(message);
//       setIsAnimating(true);
//       setTimeout(() => setIsAnimating(false), 2000);
//     }
//   }, [message]);

//   const handleClick = () => {
//     if (!isTeaching) {
//       setIsClicked(true);
//       setIsAnimating(true);
//       setCurrentMessage(t('startStudyMessage'));
      
//       // Call parent onClick if provided
//       if (onClick) {
//         setTimeout(() => onClick(), 1000);
//       }
      
//       setTimeout(() => {
//         setIsAnimating(false);
//       }, 3000);
//     }
//   };

//   const avatarStyle = {
//     width: '200px',
//     height: '200px',
//     margin: '0 auto 20px',
//     borderRadius: '50%',
//     background: isClicked || isTeaching 
//       ? 'linear-gradient(45deg, #FF6B6B, #4ECDC4)' 
//       : 'linear-gradient(45deg, #667eea, #764ba2)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '100px',
//     cursor: isTeaching ? 'default' : 'pointer',
//     transition: 'all 0.5s ease',
//     transform: isAnimating ? 'scale(1.1)' : 'scale(1)',
//     boxShadow: isAnimating 
//       ? '0 0 40px rgba(255, 107, 107, 0.6)' 
//       : '0 10px 30px rgba(0,0,0,0.2)',
//     animation: isAnimating ? 'pulse 0.6s ease-in-out' : 'none',
//     border: '5px solid white'
//   };

//   return (
//     <div style={{
//       textAlign: 'center',
//       margin: '20px auto',
//       padding: '30px',
//       borderRadius: '25px',
//       background: 'rgba(255, 255, 255, 0.95)',
//       backdropFilter: 'blur(10px)',
//       boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
//       maxWidth: '450px',
//       border: '1px solid rgba(255, 255, 255, 0.2)'
//     }}>
//       <div 
//         onClick={handleClick}
//         style={avatarStyle}
//       >
//         {isAnimating ? '😊' : (isTeaching ? '👩‍🏫' : '👋')}
//       </div>
      
//       <h3 style={{
//         margin: '0 0 15px 0',
//         fontSize: '24px',
//         color: '#333',
//         fontWeight: 'bold'
//       }}>
//         {currentMessage || t('avatarGreeting')}
//       </h3>
      
//       {!isTeaching && !isClicked && (
//         <p style={{
//           margin: '10px 0',
//           fontSize: '16px',
//           color: '#666',
//           background: 'linear-gradient(45deg, #667eea, #764ba2)',
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent'
//         }}>
//           {t('clickToStart')}
//         </p>
//       )}

//       {currentMessage && (
//         <VoiceInstruction 
//           text={currentMessage} 
//           language={i18n.language} 
//           autoPlay={true} 
//         />
//       )}

//       <style jsx>{`
//         @keyframes pulse {
//           0% { 
//             transform: scale(1);
//             box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7);
//           }
//           70% { 
//             transform: scale(1.05);
//             box-shadow: 0 0 0 20px rgba(255, 107, 107, 0);
//           }
//           100% { 
//             transform: scale(1);
//             box-shadow: 0 0 0 0 rgba(255, 107, 107, 0);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Avatar;


import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import VoiceInstruction from './VoiceInstruction';

const Avatar = ({ page = 'home', onClick, isTeaching = false, message = '' }) => {
  const { t, i18n } = useTranslation();
  const [isClicked, setIsClicked] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');

  const handleClick = () => {
    if (page === 'home' && !isTeaching) {
      setIsClicked(true);
      setCurrentMessage(t('startStudyMessage'));
      if (onClick) onClick();
    }
  };

  return (
    <div style={{
      textAlign: 'center',
      margin: '30px auto',
      padding: '30px',
      maxWidth: '400px'
    }}>
      <div 
        onClick={handleClick}
        style={{
          width: '200px',
          height: '200px',
          margin: '0 auto 25px',
          borderRadius: '50%',
          background: isClicked || isTeaching 
            ? 'linear-gradient(45deg, #FF6B6B, #4ECDC4)' 
            : 'linear-gradient(45deg, #667eea, #764ba2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '100px',
          cursor: page === 'home' ? 'pointer' : 'default',
          transition: 'all 0.5s ease',
          boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
          border: '5px solid white',
          animation: isClicked ? 'none' : 'bounce 2s infinite'
        }}
      >
        {isClicked ? '😊' : (isTeaching ? '👩‍🏫' : '👋')}
      </div>
      
      <h3 style={{
        margin: '0 0 15px 0',
        fontSize: '22px',
        color: '#333',
        fontWeight: 'bold'
      }}>
        {message || currentMessage || t('avatarGreeting')}
      </h3>
      
      {page === 'home' && !isClicked && (
        <p style={{
          margin: '10px 0',
          fontSize: '16px',
          color: '#666',
          fontStyle: 'italic'
        }}>
          {t('clickToStart')}
        </p>
      )}

      {(currentMessage || message) && (
        <VoiceInstruction 
          text={currentMessage || message} 
          language={i18n.language} 
          autoPlay={true} 
        />
      )}

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-15px); }
          60% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};

export default Avatar;

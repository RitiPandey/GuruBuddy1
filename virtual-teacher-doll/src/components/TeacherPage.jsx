// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import VoiceInstruction from './VoiceInstruction';
// import { useNavigate } from 'react-router-dom';

// const TeacherPage = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const [studentInput, setStudentInput] = useState('');
//   const [message, setMessage] = useState(t('startStudyMessage'));
//   const [isListening, setIsListening] = useState(false);
//   const [error, setError] = useState('');

//   const startVoiceRecognition = () => {
//     if (!('webkitSpeechRecognition' in window)) {
//       setError('Speech recognition is not supported in this browser');
//       return;
//     }

//     setError('');
//     setIsListening(true);

//     const recognition = new window.webkitSpeechRecognition();
//     recognition.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US';
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;
//     recognition.continuous = false;

//     recognition.onresult = (event) => {
//       const speechResult = event.results[0][0].transcript.toLowerCase();
//       setStudentInput(speechResult);
//       setIsListening(false);
//     };

//     recognition.onerror = () => {
//       setError('Voice recognition failed. Please try typing.');
//       setIsListening(false);
//     };

//     recognition.onend = () => {
//       setIsListening(false);
//     };

//     recognition.start();
//   };

//   const handleInputChange = (e) => {
//     setStudentInput(e.target.value);
//   };

//   const handleSubmit = () => {
//     const input = studentInput.toLowerCase();

//     // For demo: If input mentions 'lesson 1' or 'chapter 1' redirect to that lesson
//     if (input.includes('lesson 1') || input.includes('chapter 1') || input.includes('intro')) {
//       navigate('/lessons/1');
//     } else {
//       alert('Sorry, I did not understand. Please try typing or saying "Lesson 1".');
//     }
//   };

//   return (
//     <div style={{ padding: 30, maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
//       <VoiceInstruction text={message} language={i18n.language} autoPlay={true} />

//       <div style={{
//         fontSize: 140,
//         cursor: 'default',
//         userSelect: 'none',
//         marginBottom: 20
//       }}>👩‍🏫</div>

//       <h2>{message}</h2>

//       <input 
//         type="text"
//         value={studentInput}
//         onChange={handleInputChange}
//         placeholder="Type the lesson name here"
//         style={{
//           width: '80%',
//           padding: '10px',
//           fontSize: '16px',
//           borderRadius: '8px',
//           border: '1px solid #ccc',
//           marginBottom: '15px'
//         }}
//       />

//       <div>
//         <button 
//           onClick={startVoiceRecognition}
//           disabled={isListening}
//           style={{
//             padding: '10px 20px',
//             marginRight: '10px',
//             fontSize: '16px',
//             cursor: isListening ? 'not-allowed' : 'pointer',
//             borderRadius: '8px',
//             backgroundColor: isListening ? '#888' : '#667eea',
//             color: 'white',
//             border: 'none'
//           }}
//         >{isListening ? 'Listening...' : '🎤 Speak'}</button>

//         <button 
//           onClick={handleSubmit}
//           style={{
//             padding: '10px 30px',
//             fontSize: '16px',
//             cursor: 'pointer',
//             borderRadius: '8px',
//             backgroundColor: '#764ba2',
//             color: 'white',
//             border: 'none'
//           }}
//         >Submit</button>
//       </div>

//       {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}
//     </div>
//   );
// };

// export default TeacherPage;


import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';

const TeacherPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [studentInput, setStudentInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');

  const startVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window)) {
      setError('Speech recognition not supported');
      return;
    }

    setError('');
    setIsListening(true);

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US';
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      setStudentInput(speechResult);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setError('Voice recognition failed. Please try typing.');
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSubmit = () => {
    const input = studentInput.toLowerCase();
    if (input.includes('lesson') || input.includes('chapter') || input.includes('पाठ')) {
      navigate('/lessons');
    } else if (input.includes('quiz') || input.includes('प्रश्न')) {
      navigate('/quiz');
    } else {
      alert('Try saying "lesson" or "quiz"');
    }
  };

  return (
    <div style={{
      padding: '40px',
      maxWidth: '700px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '25px',
        padding: '40px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <Avatar 
          isTeaching={true}
          message={t('startStudyMessage')}
        />

        <h2 style={{ color: '#333', marginBottom: '30px' }}>
          What would you like to learn today?
        </h2>

        <input 
          type="text"
          value={studentInput}
          onChange={(e) => setStudentInput(e.target.value)}
          placeholder="Type lesson name or speak..."
          style={{
            width: '80%',
            padding: '15px',
            fontSize: '18px',
            borderRadius: '12px',
            border: '3px solid #667eea',
            marginBottom: '20px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}
        />

        <div style={{ marginBottom: '20px' }}>
          <button 
            onClick={startVoiceRecognition}
            disabled={isListening}
            style={{
              padding: '15px 25px',
              marginRight: '15px',
              fontSize: '16px',
              borderRadius: '12px',
              border: 'none',
              background: isListening ? '#ccc' : '#4ECDC4',
              color: 'white',
              cursor: isListening ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {isListening ? '🎤 Listening...' : '🎤 Speak'}
          </button>

          <button 
            onClick={handleSubmit}
            disabled={!studentInput}
            style={{
              padding: '15px 30px',
              fontSize: '16px',
              borderRadius: '12px',
              border: 'none',
              background: studentInput ? '#FF6B6B' : '#ccc',
              color: 'white',
              cursor: studentInput ? 'pointer' : 'not-allowed',
              fontWeight: 'bold'
            }}
          >
            Submit
          </button>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
};

export default TeacherPage;

// import React, { useEffect } from 'react';

// const VoiceInstruction = ({ text, language, autoPlay = true }) => {
//   useEffect(() => {
//     if (!text || !autoPlay) return;

//     const speak = () => {
//       const utterance = new window.SpeechSynthesisUtterance(text);
//       utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
//       utterance.rate = 0.8;
//       utterance.pitch = 1.1;
      
//       window.speechSynthesis.cancel();
//       setTimeout(() => {
//         window.speechSynthesis.speak(utterance);
//       }, 100);
//     };

//     speak();

//     return () => window.speechSynthesis.cancel();
//   }, [text, language, autoPlay]);

//   return null;
// };

// export default VoiceInstruction;


import React, { useEffect } from 'react';

const VoiceInstruction = ({ text, language, autoPlay = true }) => {
  useEffect(() => {
    if (!text || !autoPlay || !window.speechSynthesis) return;

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.8;
    utterance.pitch = 1;
    
    window.speechSynthesis.cancel();
    
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 100);

    return () => window.speechSynthesis.cancel();
  }, [text, language, autoPlay]);

  return null;
};

export default VoiceInstruction;

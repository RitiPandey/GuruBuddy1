// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import './i18n'; // Make sure this import is here

// import Navigation from './components/Navigation';
// import Home from './components/Home';
// import LessonsPage from './components/LessonPage';
// import QuizPage from './components/Quiz';
// import ProgressPage from './components/ProgressPage';

// function App() {
//   return (
//     <Router>
//       <div style={{
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
//       }}>
//         <Navigation />
        
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/lessons" element={<LessonsPage />} />
//           <Route path="/quiz" element={<QuizPage />} />
//           <Route path="/progress" element={<ProgressPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './i18n';

import Navigation from './components/Navigation';
import Home from './components/Home';
import LessonPage from './components/LessonPage';
import Quiz from './components/Quiz';
import ProgressPage from './components/ProgressPage';
import TeacherPage from './components/TeacherPage';

function App() {
  return (
    <Router>
      <div style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <Navigation />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teacher" element={<TeacherPage />} />
          <Route path="/lessons" element={<LessonPage />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

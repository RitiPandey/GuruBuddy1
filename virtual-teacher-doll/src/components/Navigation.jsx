// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { Link, useLocation } from 'react-router-dom';

// const Navigation = () => {
//   const { t } = useTranslation();
//   const location = useLocation();

//   const navItems = [
//     { path: '/', label: t('home'), icon: '🏠' },
//     { path: '/lessons', label: t('lessons'), icon: '📚' },
//     { path: '/quiz', label: t('quiz'), icon: '❓' },
//     { path: '/progress', label: t('progress'), icon: '📊' }
//   ];

//   return (
//     <nav style={{
//       display: 'flex',
//       justifyContent: 'center',
//       gap: '20px',
//       padding: '15px',
//       background: 'rgba(255, 255, 255, 0.95)',
//       borderRadius: '15px',
//       margin: '20px 0',
//       boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
//     }}>
//       {navItems.map((item) => (
//         <Link
//           key={item.path}
//           to={item.path}
//           style={{
//             textDecoration: 'none',
//             padding: '12px 20px',
//             borderRadius: '10px',
//             background: location.pathname === item.path 
//               ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
//               : 'transparent',
//             color: location.pathname === item.path ? 'white' : '#333',
//             border: location.pathname === item.path ? 'none' : '2px solid #ddd',
//             transition: 'all 0.3s ease',
//             fontWeight: 'bold',
//             fontSize: '14px'
//           }}
//         >
//           {item.icon} {item.label}
//         </Link>
//       ))}
//     </nav>
//   );
// };

// export default Navigation;


import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('home'), icon: '🏠' },
    { path: '/lessons', label: t('lessons'), icon: '📚' },
    { path: '/quiz', label: t('quiz'), icon: '❓' },
    { path: '/progress', label: t('progress'), icon: '📊' }
  ];

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      padding: '20px',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      margin: '20px auto',
      maxWidth: '600px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      backdropFilter: 'blur(10px)'
    }}>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            textDecoration: 'none',
            padding: '12px 20px',
            borderRadius: '12px',
            background: location.pathname === item.path 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              : 'transparent',
            color: location.pathname === item.path ? 'white' : '#333',
            border: location.pathname === item.path ? 'none' : '2px solid #ddd',
            transition: 'all 0.3s ease',
            fontWeight: 'bold',
            fontSize: '16px',
            boxShadow: location.pathname === item.path 
              ? '0 4px 15px rgba(102, 126, 234, 0.4)' 
              : 'none'
          }}
        >
          {item.icon} {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;

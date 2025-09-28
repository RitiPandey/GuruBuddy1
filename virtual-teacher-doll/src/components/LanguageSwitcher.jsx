// // // import React from 'react';
// // // import { useTranslation } from 'react-i18next';

// // // const LanguageSwitcher = () => {
// // //   const { i18n, t } = useTranslation();

// // //   return (
// // //     <div style={{
// // //       textAlign: 'center',
// // //       marginBottom: '20px'
// // //     }}>
// // //       <label style={{ 
// // //         marginRight: '10px', 
// // //         fontWeight: 'bold',
// // //         color: '#333'
// // //       }}>
// // //         {t('selectLanguage')}:
// // //       </label>
// // //       <select 
// // //         value={i18n.language} 
// // //         onChange={e => i18n.changeLanguage(e.target.value)}
// // //         style={{
// // //           padding: '8px 15px',
// // //           fontSize: '16px',
// // //           borderRadius: '8px',
// // //           border: '2px solid #667eea',
// // //           background: 'white',
// // //           cursor: 'pointer',
// // //           color: '#333'
// // //         }}
// // //       >
// // //         <option value="en">🇺🇸 English</option>
// // //         <option value="hi">🇮🇳 हिन्दी</option>
// // //       </select>
// // //     </div>
// // //   );
// // // };

// // // export default LanguageSwitcher;


// // import React from 'react';
// // import { useTranslation } from 'react-i18next';

// // const LanguageSwitcher = () => {
// //   const { i18n, t } = useTranslation();

// //   const handleChange = (event) => {
// //     i18n.changeLanguage(event.target.value);
// //   }

// //   return (
// //     <div style={{textAlign: "center", marginBottom: 20}}>
// //       <label style={{marginRight: 10, fontWeight: 'bold'}}>{t('selectLanguage')}</label>
// //       <select 
// //         value={i18n.language} 
// //         onChange={handleChange}
// //         style={{
// //           padding: "8px 14px",
// //           fontSize: 16,
// //           borderRadius: 6,
// //           border: '1px solid #ccc'
// //         }}
// //       >
// //         <option value="en">English</option>
// //         <option value="hi">हिन्दी</option>
// //       </select>
// //     </div>
// //   );
// // };

// // export default LanguageSwitcher;
// import React from 'react';
// import { useTranslation } from 'react-i18next';

// const LanguageSwitcher = () => {
//   const { i18n, t } = useTranslation();

//   const handleLanguageChange = (event) => {
//     const selectedLang = event.target.value;
//     i18n.changeLanguage(selectedLang);
//   };

//   return (
//     <div style={{
//       textAlign: 'center',
//       marginBottom: '25px'
//     }}>
//       <label style={{ 
//         marginRight: '12px', 
//         fontWeight: 'bold',
//         color: '#333',
//         fontSize: '16px'
//       }}>
//         {t('selectLanguage')}:
//       </label>
//       <select 
//         value={i18n.language} 
//         onChange={handleLanguageChange}
//         style={{
//           padding: '10px 15px',
//           fontSize: '16px',
//           borderRadius: '8px',
//           border: '2px solid #667eea',
//           background: 'white',
//           cursor: 'pointer',
//           color: '#333',
//           fontWeight: 'bold',
//           boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
//         }}
//       >
//         <option value="en">🇺🇸 English</option>
//         <option value="hi">[translate:🇮🇳 हिन्दी]</option>
//       </select>
//     </div>
//   );
// };

// export default LanguageSwitcher;


import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();

  const handleLanguageChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div style={{
      textAlign: 'center',
      marginBottom: '30px'
    }}>
      <label style={{ 
        marginRight: '15px', 
        fontWeight: 'bold',
        color: '#333',
        fontSize: '18px'
      }}>
        {t('selectLanguage')}:
      </label>
      <select 
        value={i18n.language} 
        onChange={handleLanguageChange}
        style={{
          padding: '12px 20px',
          fontSize: '16px',
          borderRadius: '10px',
          border: '3px solid #667eea',
          background: 'white',
          cursor: 'pointer',
          color: '#333',
          fontWeight: 'bold',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease'
        }}
      >
        <option value="en">🇺🇸 English</option>
        <option value="hi">🇮🇳 हिन्दी</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;

// import { useEffect } from 'react';

// export default function ThemeOption({ theme }) {
  
//   const setTheme = () => {
//     document.querySelector('body').setAttribute('data-theme', theme);
//     localStorage.setItem('selectedTheme', theme); 
//   };

//   useEffect(() => {
//     const savedTheme = localStorage.getItem('selectedTheme');
//     if (savedTheme) {
//       document.querySelector('body').setAttribute('data-theme', savedTheme);
//     }
//   }, []);

//   return (
//     <div onClick={setTheme} className='theme-option' id={`theme-${theme}`}>
//     </div>
//   );
// }

import { useTheme } from '../useTheme';

export default function ThemeOption({ theme }) {
  const { setTheme } = useTheme();

  return (
    <div onClick={() => setTheme(theme)} className='theme-option' id={`theme-${theme}`}>
    </div>
  );
}
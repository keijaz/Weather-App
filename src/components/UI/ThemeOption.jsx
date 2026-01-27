import { useTheme } from '../Functions/useTheme';

export default function ThemeOption({ theme }) {
  const { setTheme } = useTheme();
  return (
    <div onClick={() => setTheme(theme)} className='theme-option' id={`theme-${theme}`}>
    </div>
  );
}

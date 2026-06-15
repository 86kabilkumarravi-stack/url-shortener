import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { useTheme } from '@/hooks/useTheme.js';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Button type="button" variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
};

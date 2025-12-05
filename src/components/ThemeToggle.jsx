import { Moon, Sun } from 'lucide-react';
import React, { useEffect } from 'react'

export default function ThemeToggle() {
    const [isDarkMode, setIsDarkMode] = React.useState(false);
    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDarkMode(true);
        }
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
            setIsDarkMode(true);
        }else {
            document.documentElement.classList.remove('dark');
            setIsDarkMode(false);
        }
    }, []);

  return (
    <button onClick={toggleTheme} 
    className="p-2 fixed max-sm:hidden top-5 right-5 z-90 rounded-full animate-bounce">
        {isDarkMode ? 
        <Sun className='h-6 w-6 text-yellow-300'/> : 
        <Moon className='h-6 w-6 text-blue-900' />}
    </button>
  )
}

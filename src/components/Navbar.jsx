import { Menu, X } from 'lucide-react';
import React from 'react'

const navItesm = [

    {name: 'Home', href: '#hero'},
    {name: 'About', href: '#about'},
    {name: 'Skills', href: '#skills'},
    {name: 'Projects', href: '#projects'},
    {name: 'Contact', href: '#contact'},   
]

export default function () {
    
    const [isScroll, setIsScroll] = React.useState(false);
    const [isOpen, setIsOpen] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
          setIsScroll(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, []);

  return (
    <nav className='w-full flex items-center justify-center py-4 bg-background/80 backdrop-blur-sm fixed top-0 z-50'>
        <div className='container flex items-center justify-between px-4 md:px-0'> 
            <a href="#hero" className='text-2xl font-bold text-blue-600/100 flex items-center hidden md:flex'>
                <span className='relative z-10'>
                    <span className='text-foreground'>Prince YOMBI </span> Portfolio
                </span>
            </a>
            {/* Desktop and Mobile Navbar */}
                <div 
                    className={
                        isOpen
                        ? 'flex flex-col items-center gap-4 absolute top-80 left-0 w-full py-4 md:py-0 transition-all duration-300 ease-in-out'
                        : 'hidden md:flex md:flex-row items-center gap-4  w-full md:w-auto py-4 md:py-0 bg-background/90 md:bg-transparent transition-all duration-300 ease-in-out'
                    }
                >
                    {navItesm.map((item, index) => (
                        <a 
                            key={index }
                            href={item.href}
                            className='text-foreground/80 hover:text-blue-600/100 mx-4 transition-colors duration-300'
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

            {/* Desktop and Mobile Navbar */}
            <button onClick={()=>setIsOpen((prev)=> !prev)}
                
                className='md:hidden text-foreground/80 hover:text-blue-600/100 transition-colors duration-300'
                aria-label={isOpen ? "Close Menu" : "Open Menu"}
            >
                {
                    isOpen ? <X size={24}/> : <Menu size={24}/>
                }
            </button>
        </div>
    </nav>
  )
}

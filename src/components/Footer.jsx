import { ArrowUp, CopyrightIcon } from 'lucide-react'
import React from 'react'

export default function Footer() {
 return (
    <footer className='text-white py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center'>
        <p className='text-sm text-muted-foreground flex items-center gap-2'>
            <CopyrightIcon size={16}/> {new Date().getFullYear} LIPYSoft.co, All rights reserved.
        </p>
        <a href="#hero" className='p-2 rounded-full bg-primary /10 hover;bg-primary/20 text-^rimary transition-colors'>
            <ArrowUp/>
        </a>
    </footer>
  )
}

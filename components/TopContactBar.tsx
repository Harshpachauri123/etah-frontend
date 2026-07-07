'use client'

import { Mail, Phone, Share2, MessageCircle, Zap } from 'lucide-react'
import { useState } from 'react'

export default function TopContactBar() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en')

  return (
    <div className="w-full bg-slate-800 text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>+91 5724-222-111</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>info@etahparishad.gov.in</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a href="#" className="hover:text-blue-400 transition" title="Share">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-blue-400 transition" title="Message">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-blue-400 transition" title="Connect">
              <Zap className="w-4 h-4" />
            </a>
          </div>
          {/* <div className="border-l border-slate-600 pl-4">
            <button
              suppressHydrationWarning
              onClick={() => setLanguage('en')}
              className={`mr-2 ${language === 'en' ? 'text-blue-400 font-bold' : ''}`}
            >
              EN
            </button>
            <span className="text-slate-500">|</span>
            <button
              suppressHydrationWarning
              onClick={() => setLanguage('hi')}
              className={`ml-2 ${language === 'hi' ? 'text-blue-400 font-bold' : ''}`}
            >
              HI
            </button>
          </div> */}
        </div>
      </div>
    </div>
  )
}


'use client'

import { Search, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavigationHeader() {
  const pathname = usePathname()

  // Helper function active link check karne ke liye
  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true
    if (path !== '/' && pathname.startsWith(path)) return true
    return false
  }

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-8">
        
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Nagar Palika Logo" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold text-blue-700">Nagar Palika Parishad, Etah</h1>
            <p className="text-medium text-black-600">Etah, Uttar Pradesh, India</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { name: 'Home', path: '/' },
            { name: 'Chairman', path: '/chairman' },
            { name: 'Forms', path: '/forms' },
            { name: 'Gallery', path: '/gallery' },
            { name: 'Contact', path: '/contact' },
          ].map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`px-3 py-2 rounded text-sm font-medium transition cursor-pointer ${
                isActive(link.path)
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="hidden sm:flex items-center bg-gray-100 rounded-lg px-3 py-2 gap-2 flex-1 max-w-xs">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            suppressHydrationWarning
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>

        {/* Action Button Section */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Simple Standard Next.js Sign Up Link */}
          <button
            suppressHydrationWarning
              className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-800"
            >
              <UserPlus className="h-4 w-4" />
              <span>Sign Up</span>
            </button>
        </div>
      </div>

      {/* Secondary Navbar */}
      <nav className="w-full bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 text-lg overflow-x-auto whitespace-nowrap">
          {[
            { name: 'About', path: '/about' },
            { name: 'Department', path: '/department' },
            { name: 'Our Services', path: '/services' },
            { name: 'Public Grievance', path: '/publicgrievance' },
            { name: 'Schemes', path: '/schemes' },
            { name: 'Events', path: '/events' },
            { name: 'Staff', path: '/staff' },
            { name: 'RtiAct', path: '/rtiact' },
            { name: 'Property Tax', path: '/propertytax' },
          ].map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`py-3 transition px-2 block cursor-pointer ${
                isActive(link.path) ? 'bg-blue-900' : 'hover:bg-blue-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

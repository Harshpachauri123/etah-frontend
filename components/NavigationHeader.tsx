
'use client'

import { Show, UserButton, useAuth } from '@clerk/nextjs'
import { Search, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavigationHeader() {
  const pathname = usePathname()
  const { isSignedIn } = useAuth()

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true
    if (path !== '/' && pathname.startsWith(path)) return true
    return false
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4">
        
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Nagar Palika Logo" className="h-12 w-12" />
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Nagar Palika Parishad, Etah
            </h1>
            <p className="text-medium text-black-600">
              Etah, Uttar Pradesh, India
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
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
              className={`cursor-pointer rounded px-3 py-2 text-sm font-medium transition ${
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
        <div className="hidden flex-1 max-w-xs items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 sm:flex">
          <Search className="h-4 w-4 text-gray-400" />
          <input
            suppressHydrationWarning
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* Action Button Section with Clerk Auth */}
        <div className="flex shrink-0 items-center gap-3">
          {!isSignedIn ? (
            <Link
              href="/sign-in"
              className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-800"
            >
              <UserPlus className="h-4 w-4" />
              <span>Sign In</span>
            </Link>
          ) : (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: 'w-10 h-10',
                },
              }}
            />
          )}
        </div>
      </div>

      {/* Secondary Navbar */}
      <nav className="w-full bg-blue-700 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto whitespace-nowrap px-4 text-lg">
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
              className={`block cursor-pointer px-2 py-3 transition ${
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

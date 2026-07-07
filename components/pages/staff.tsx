'use client'

import React from 'react'
import { Briefcase, Phone, Mail } from 'lucide-react'

interface StaffMember {
  id: string
  nameKey: string
  roleKey: string
  phone: string
  email: string
}

export default function Staff() {
  // Staff dataset mapped directly from your UI screenshots
  const staffList: StaffMember[] = [
    {
      id: 'Chairman',
      nameKey: ' Mrs. Sudha Gupta',
      roleKey: 'Chairman',
      phone: '+91 9876543210',
      email: 'chairman@etahparishad.gov.in',
    },
    {
      id: 'Eo',
      nameKey: 'Mr. Nihal Singh',
      roleKey: 'Executive Officer (EO)',
      phone: '+91 9876543211',
      email: 'eo@etahparishad.gov.in',
    },
    {
      id: 'PW-Head',
      nameKey: 'PW Name',
      roleKey: 'Public WorkHead',
      phone: '+91 9876543212',
      email: 'pw@etahparishad.gov.in',
    },
    {
      id: 'Revenue',
      nameKey: 'Revenue Name',
      roleKey: 'Revenue Officer',
      phone: '+91 9876543213',
      email: 'revenue@etahparishad.gov.in',
    },
    {
      id: 'Health',
      nameKey: 'Health Name',
      roleKey: 'Health Officer',
      phone: '+91 9876543214',
      email: 'health@etahparishad.gov.in',
    },
    {
      id: 'Sanitation',
      nameKey: 'Sanitation Name',
      roleKey: 'Sanitation Head',
      phone: '+91 9876543215',
      email: 'sanitation@etahparishad.gov.in',
    },
  ]

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      
      {/* Purple Hero Header Section */}
      <section className="w-full bg-[#9333ea] text-white py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Staff</h1>
          <p className="text-purple-100 text-lg">Staff Description</p>
        </div>
      </section>

      {/* 3-Column Profile Cards Grid Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {staffList.map((member) => (
            <div 
              key={member.id} 
              className="bg-white rounded-2xl border border-purple-500 overflow-hidden shadow-sm flex flex-col"
            >
              {/* Card Upper Segment (Purple Header) */}
              <div className="bg-[#9333ea] text-white p-6 flex flex-col items-center text-center gap-2">
                <Briefcase className="h-10 w-10 stroke-[1.5]" />
                <div>
                  <h2 className="text-xl font-bold tracking-wide">{member.nameKey}</h2>
                  <p className="text-purple-200 text-sm font-medium mt-0.5">{member.roleKey}</p>
                </div>
              </div>

              {/* Card Lower Segment (Contact Info & Button) */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone className="h-5 w-5 text-[#9333ea]" />
                    <span className="text-sm font-medium">{member.phone}</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-gray-700">
                    <Mail className="h-5 w-5 text-[#9333ea]" />
                    <span className="text-sm font-medium break-all">{member.email}</span>
                  </div>
                </div>

                {/* Call to Action Button */}
                <button 
                  type="button"
                  className="w-full bg-[#9333ea] hover:bg-[#7e22ce] text-white font-semibold py-3 px-4 rounded-xl transition text-center text-sm tracking-wide"
                >
                  Send Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

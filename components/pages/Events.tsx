'use client'

import React from 'react'
import { Calendar, Clock, MapPin } from 'lucide-react'

interface EventItem {
  id: string
  title: string
  descriptionKey: string
  date: string
  time: string
  location: string
}

export default function Events() {
  // Event data derived directly from the layout cards in your screenshots
  const eventsList: EventItem[] = [
    {
      id: 'Swachh-Bharat',
      title: 'Swachh BharatDay',
      descriptionKey: 'Event SwachhDesc',
      date: '15 Mar 2024',
      time: '10:00 AM',
      location: 'Town Hall'
    },
    {
      id: 'citizen-Awareness',
      title: 'Citizen AwarenessProgram',
      descriptionKey: 'Event CitizenDesc',
      date: '22 Mar 2024',
      time: '2:00 PM',
      location: 'Community Center'
    },
    {
      id: 'Infra-Open',
      title: 'Infrastructure Open',
      descriptionKey: 'Event InfraDesc',
      date: '29 Mar 2024',
      time: '11:00 AM',
      location: 'Station Road'
    },
    {
      id: 'Public-meeting',
      title: 'Public Meeting',
      descriptionKey: 'Event MeetingDesc',
      date: '05 Apr 2024',
      time: '3:00 PM',
      location: 'Municipal Building'
    }
  ]

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      
      {/* Green Banner Section */}
      <section className="w-full bg-[#10b981] text-white py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Events</h1>
          <p className="text-emerald-100 text-lg">Events Description</p>
        </div>
      </section>

      {/* Grid Cards Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          {eventsList.map((event) => (
            <div 
              key={event.id} 
              className="bg-white rounded-xl border border-emerald-500 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {/* Card Header Title */}
              <div className="bg-[#10b981] text-white px-6 py-4">
                <h2 className="text-xl md:text-2xl font-bold tracking-wide">{event.title}</h2>
              </div>

              {/* Card Body Details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-gray-600 mb-6 font-medium">{event.descriptionKey}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <Calendar className="h-5 w-5 text-[#10b981]" />
                      <span className="font-semibold text-sm md:text-base">{event.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <Clock className="h-5 w-5 text-[#10b981]" />
                      <span className="font-semibold text-sm md:text-base">{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-700">
                      <MapPin className="h-5 w-5 text-[#10b981]" />
                      <span className="font-semibold text-sm md:text-base">{event.location}</span>
                    </div>
                  </div>
                </div>

                {/* Registration Action Button */}
                <button 
                  type="button"
                  className="w-full bg-[#10b981] hover:bg-[#0fa572] text-white font-semibold py-3 px-4 rounded-lg transition dynamic-btn text-center"
                >
                  Register Event
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Lower Upcoming Calendar Banner Block */}
        <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-8 flex flex-col gap-4 items-start shadow-inner">
          <h2 className="text-2xl font-bold text-blue-900 tracking-wide">Upcoming Events</h2>
          <p className="text-blue-700 font-medium">Events CalendarDesc</p>
          <button 
            type="button"
            className="bg-[#10b981] hover:bg-[#0fa572] text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            View Calendar
          </button>
        </div>
      </main>
    </div>
  )
}

'use client'

import { ArrowRight, MessageSquareWarning, ShieldCheck } from 'lucide-react'

export default function PublicGrievance() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 lg:py-28">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-100 blur-3xl opacity-40" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <MessageSquareWarning className="h-4 w-4" />
              Public Grievance Redressal System
            </div>

            <h2 className="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Your Voice Matters,
              <span className="block text-blue-600">
                And We Act On It
              </span>
            </h2>

            <p className="mb-6 text-lg leading-relaxed text-slate-600">
              Nagar Panchayat Mainpuri is committed to delivering a responsive
              and responsible grievance redressal ecosystem. Citizens are
              encouraged to report issues related to sanitation, water supply,
              drainage, street lighting, road maintenance, garbage collection,
              stray animals, illegal encroachments, property tax disputes, and
              any civic discomfort affecting daily life.
            </p>

            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              Each grievance registered is tracked through a structured
              monitoring system ensuring timely resolution by the concerned
              department. Our aim is to strengthen public trust by promoting
              accountability, transparency, and efficient service delivery.
            </p>

            {/* Features */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-slate-900">
                  Transparent Tracking
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Monitor complaint status at every stage.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-slate-900">
                  Quick Resolution
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Faster response by concerned departments.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-xl"
              >
                Submit Your Grievance
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100"
              >
                Track Complaint
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1400&auto=format&fit=crop"
                alt="Public Grievance Redressal"
                className="h-[550px] w-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 left-6 right-6 rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-100 p-3">
                  <ShieldCheck className="h-8 w-8 text-green-600" />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Grievance Redressal Portal
                  </h4>
                  <p className="text-sm text-slate-600">
                    Quick • Transparent • Citizen-Centric
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="absolute -top-6 -right-6 rounded-2xl bg-blue-600 px-6 py-5 text-white shadow-xl">
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm opacity-90">
                Citizen Support System
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

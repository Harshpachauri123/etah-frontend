'use client'

import { Download, Search, Filter, PhoneOff, HelpCircle } from 'lucide-react'
import { useState } from 'react'

export default function CitizenForms() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDept, setSelectedDept] = useState('All Departments')

  const forms = [
    {
      name: 'Birth Registration Form',
      department: 'Health & Vital Records',
      format: 'PDF (1.2 MB)',
    },
    {
      name: 'Property Tax Assessment Form',
      department: 'Revenue',
      format: 'PDF (850 KB)',
    },
    {
      name: 'Water Connection Application',
      department: 'Water Works',
      format: 'PDF (2.1 MB)',
    },
    {
      name: 'Trade License Renewal',
      department: 'Town Planning',
      format: 'PDF (1.5 MB)',
    },
    {
      name: 'Death Certificate Request',
      department: 'Health & Vital Records',
      format: 'PDF (1.1 MB)',
    },
    {
      name: 'Building Permission Form',
      department: 'Town Planning',
      format: 'PDF (980 KB)',
    },
    {
      name: 'Electricity Connection',
      department: 'Town Planning',
      format: 'PDF (1.3 MB)',
    },
    {
      name: 'Marriage Registration',
      department: 'Health & Vital Records',
      format: 'PDF (890 KB)',
    },
  ]

  const departments = ['All Departments', 'Health & Vital Records', 'Revenue', 'Water Works', 'Town Planning']

  const filteredForms = forms.filter((form) => {
    const matchesSearch = form.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDept = selectedDept === 'All Departments' || form.department === selectedDept
    return matchesSearch && matchesDept
  })

  return (
    <div className="w-full bg-gray-50">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Citizen Forms & Portal</h1>
          <p className="text-blue-100">
            Access all municipal forms and documents in one place
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                suppressHydrationWarning
                type="text"
                placeholder="Search forms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Showing {filteredForms.length} of {forms.length} forms
          </p>
        </div>

        {/* Document Grid Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Document Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Department
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Format
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredForms.map((form, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {form.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {form.department}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {form.format}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition">
                        <Download className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredForms.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No forms found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Support Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Submission Guidelines */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Submission Guidelines
            </h3>
            <ul className="space-y-3">
              {[
                'Download the relevant form from the list above',
                'Fill all required fields marked with an asterisk (*)',
                'Attach supporting documents in PDF format',
                'Submit through the citizen portal or in-person at our office',
                'Keep a copy of submission receipt for reference',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    ✓
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Need Assistance */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-sm p-8 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <HelpCircle className="w-6 h-6" />
                Need Assistance?
              </h3>
              <p className="text-blue-100 mb-6">
                Our dedicated citizen helpline is available 24/7 to assist you with
                any queries related to forms, submissions, or other municipal services.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4 border border-white/40">
              <div className="flex items-center gap-2 mb-2">
                <PhoneOff className="w-5 h-5" />
                <span className="font-bold text-lg">Toll-Free Helpline</span>
              </div>
              <p className="text-2xl font-bold">1800-123-4567</p>
              <p className="text-sm text-blue-100 mt-2">
                Available Monday - Friday, 9 AM - 6 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

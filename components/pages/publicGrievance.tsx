
'use client'

import { useState } from 'react'
import { 
  ArrowRight, 
  MessageSquareWarning, 
  ShieldCheck, 
  ShieldAlert, 
  FileCheck, 
  AlertCircle, 
  Send 
} from 'lucide-react'
import { motion as m, AnimatePresence } from 'framer-motion'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"

export default function PublicGrievance() {
  // form submission state and form data state

  const [submitted, setSubmitted] = useState(false)
  const [complaintId, setComplaintId] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    ward: '',
    details: '',
    address: '',
  })

  // Input change handler for form fields
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  } 
   

  // Form submission handler and generate random complaint ID
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const randomId = `MN-${Math.floor(100000 + Math.random() * 900000)}`
    setComplaintId(randomId)
    setSubmitted(true)
  }

  // Smooth scroll to form section
  const scrollToForm = () => {
    const formSection = document.getElementById('grievance-form-section')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 lg:py-28">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-100 blur-3xl opacity-40" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 mb-20">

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
              <Button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-6 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-xl cursor-pointer text-base"
              >
                Submit Your Grievance
                <ArrowRight className="h-5 w-5" />
              </Button>

              <Button
                type="button"
                variant="outline"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-6 font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100 cursor-pointer text-base"
              >
                Track Complaint
              </Button>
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

        {/* Grievance Form Section */}
        <div
          id="grievance-form-section"
          className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mt-12 scroll-mt-10"
        >
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-8 py-5 flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-wider">Grievance Submission Form</h2>
              <p className="text-[10px] text-slate-300 font-bold">
                Please fill in correct details. False complaints are subject to legal checks.
              </p>
            </div>
          </div>

          {/* Form Body */}
          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <m.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4 max-w-md mx-auto"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100 shadow-inner">
                    <FileCheck className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800">Grievance Registered Successfully</h3>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Thank you, <span className="text-blue-700 font-black">{formData.name}</span>. Your complaint is
                    submitted. Your Tracking Code is:
                  </p>
                  <span className="px-5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl font-mono text-sm font-black text-slate-800 block tracking-widest uppercase">
                    {complaintId}
                  </span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    An SMS confirmation has been sent to +91-{formData.phone}.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-4 py-2 text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Register Another Grievance
                  </Button>
                </m.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Row 1: Name, Phone, Email */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Your Full Name
                      </Label>
                      <Input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>
                    <div>
                      <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mobile Number</Label>
                      <Input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>
                    <div>
                      <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address</Label>
                      <Input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Rahul.sharma@domain.com"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Row 2: Category & Ward Dropdowns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Complaint Category
                      </Label>
                      <Select
                        required
                        value={formData.category}
                        onValueChange={(value:string|null) => setFormData({ ...formData, category: value || '' })}
                      >
                        <SelectTrigger className="w-full border border-slate-200 rounded-xl text-xs font-semibold h-auto py-2.5 focus:ring-blue-500">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Sanitation">Sanitation / Garbage Dumping</SelectItem>
                          <SelectItem value="Water Supply">Water Supply / Pipeline Leakage</SelectItem>
                          <SelectItem value="Roads">Potholes / Damaged Roadways</SelectItem>
                          <SelectItem value="Streetlights">Street Lights Malfunction</SelectItem>
                          <SelectItem value="Encroachments">Illegal Encroachment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Select Municipal Ward
                      </Label>
                      <Select
                        required
                        value={formData.ward}
                        onValueChange={(value : string|null) => setFormData({ ...formData, ward: value || '' })}
                      >
                        <SelectTrigger className="w-full border border-slate-200 rounded-xl text-xs font-semibold h-auto py-2.5 focus:ring-blue-500">
                          <SelectValue placeholder="Select Ward" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 25 }, (_, i) => (
                            <SelectItem key={i + 1} value={`Ward ${i + 1}`}>
                              Ward No. {i + 1}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Row 3: Address */}
                  <div>
                    <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                      Incident Landmark / Address
                    </Label>
                    <Input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="e.g. Near Hanuman Temple, Railway Road"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus-visible:ring-blue-500"
                    />
                  </div>

                  {/* Row 4: Description */}
                  <div>
                    <Label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                      Detailed Description of Grievance
                    </Label>
                    <Textarea
                      required
                      name="details"
                      value={formData.details}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Please explain the issue and specific location coordinates if possible"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus-visible:ring-blue-500"
                    />
                  </div>

                  {/* Alert Notice */}
                  <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs font-semibold text-amber-800">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>
                      Before submitting, please review all inputs. Reference tickets are logged directly into the Chief
                      Officer's dashboard for verification audits.
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          category: '',
                          ward: '',
                          details: '',
                          address: '',
                        })
                      }
                      className="px-5 py-2.5 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Clear Fields
                    </Button>
                    
                    <Button
                      type="submit"
                      className="flex items-center gap-1.5 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer hover:scale-105"
                    >
                      <span>Submit Official Grievance</span>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  )
}

// 'use client'

// import {
//   Mail,
//   Phone,
//   MapPin,
//   Clock,
//   Send,
// } from 'lucide-react'
// import { useState } from 'react'

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: '',
//   })

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     alert('Thank you for contacting us. We will respond soon.')
//     setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
//   }

//   return (
//     <div className="w-full bg-gray-50">
//       {/* Header */}
//       <section className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12 px-4">
//         <div className="max-w-7xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
//           <p className="text-blue-100">
//             Get in touch with Nagar Palika Parishad, Etah
//           </p>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Information */}
//           <div>
//             <h2 className="text-3xl font-bold text-blue-900 mb-8">
//               Get in Touch
//             </h2>

//             <div className="space-y-8">
//               {/* Address */}
//               <div className="flex gap-4">
//                 <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
//                 <div>
//                   <h4 className="font-bold text-gray-900 mb-1">Office Address</h4>
//                   <p className="text-gray-700">
//                     Etah Town Hall, Station Road
//                     <br />
//                     Etah - 207001
//                     <br />
//                     Uttar Pradesh, India
//                   </p>
//                 </div>
//               </div>

//               {/* Phone */}
//               <div className="flex gap-4">
//                 <Phone className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
//                 <div>
//                   <h4 className="font-bold text-gray-900 mb-1">Telephone</h4>
//                   <p className="text-gray-700">
//                     Office: +91 5724-222-111
//                     <br />
//                     Toll-Free: 1800-123-4567
//                   </p>
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="flex gap-4">
//                 <Mail className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
//                 <div>
//                   <h4 className="font-bold text-gray-900 mb-1">Email</h4>
//                   <p className="text-gray-700">
//                     info@etahparishad.gov.in
//                     <br />
//                     grievance@etahparishad.gov.in
//                   </p>
//                 </div>
//               </div>

//               {/* Hours */}
//               <div className="flex gap-4">
//                 <Clock className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
//                 <div>
//                   <h4 className="font-bold text-gray-900 mb-1">Office Hours</h4>
//                   <p className="text-gray-700">
//                     Monday - Friday: 9:00 AM - 5:00 PM
//                     <br />
//                     Saturday: 10:00 AM - 2:00 PM
//                     <br />
//                     Sunday & Holidays: Closed
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="bg-white rounded-lg shadow-sm p-8">
//             <h2 className="text-3xl font-bold text-blue-900 mb-8">Send us a Message</h2>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-900 mb-2">
//                   Full Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="Your name"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-900 mb-2">
//                   Email Address *
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="your@email.com"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-900 mb-2">
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="+91 XXXXX-XXXXX"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-900 mb-2">
//                   Subject *
//                 </label>
//                 <input
//                   type="text"
//                   name="subject"
//                   value={formData.subject}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="Subject of your inquiry"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-900 mb-2">
//                   Message *
//                 </label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                   rows={5}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="Your message here..."
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold hover:bg-blue-800 transition flex items-center justify-center gap-2"
//               >
//                 <Send className="w-5 h-5" />
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
'use client'

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for contacting us. We will respond soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="w-full bg-gray-50">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-blue-100">
            Get in touch with Nagar Palika Parishad, Etah
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8">
              Get in Touch
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Address</h4>
                  <p className="text-gray-700">
                    Nagar Palika Parishad Etah
                    <br />
                    G.T. Road, Near Station Road
                    <br />
                    Etah - 207001
                    <br />
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Telephone</h4>
                  <p className="text-gray-700">
                    Office: +91 5724-222-111
                    <br />
                    Toll-Free: 1800-123-4567
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-700">
                    info@etahparishad.gov.in
                    <br />
                    grievance@etahparishad.gov.in
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Hours</h4>
                  <p className="text-gray-700">
                    Monday - Friday: 9:00 AM - 5:00 PM
                    <br />
                    Saturday: 10:00 AM - 2:00 PM
                    <br />
                    Sunday & Holidays: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Send us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Email Address *
                </label>
                <input
                  type="type"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+91 XXXXX-XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Subject of your inquiry"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold hover:bg-blue-800 transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* New Google Maps Section */}
        <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-blue-700" />
              Find Us on Google Maps
            </h3>
            <p className="text-sm text-gray-500 ml-8">Nagar Palika Parishad, G.T. Road, Etah</p>
          </div>
          
          <div className="w-full h-[450px] rounded-lg overflow-hidden border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.8521571439446!2d78.65860717616142!3d27.567083032360814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974a350bfb683bf%3A0xe726487a3cbbfb9a!2sNagar%20Palika%20Parishad%20Office%2C%20Etah!5e0!3m2!1sen!2sin!4v1717930000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nagar Palika Parishad Etah Location"
              className="w-full h-full"
            />
          </div>
        </div>

      </div>
    </div>
  )
}

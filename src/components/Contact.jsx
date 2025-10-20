import { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resultMessage, setResultMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setResultMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '32d97fda-1333-49ae-8d06-ef82c748d270',
          ...formData
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setResultMessage('Message sent successfully! ✅')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setResultMessage('Failed to send message. Please try again. ❌')
      }
    } catch (error) {
      setResultMessage('An error occurred. Please try again. ❌')
      console.error('Error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">
            Get In <span className="text-purple-400">Touch</span>
          </h2>
          <p className="text-gray-300 text-lg">Let's work together on your next project</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <FaEnvelope size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Email</h3>
                <p className="text-gray-300">chillbdx@outlook.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Location</h3>
                <p className="text-gray-300">Blida, Algeria</p>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="text-xl font-semibold mb-4">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/abdellahsaidi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-600 transition"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/chill-bdx-11658338b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-600 transition"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-purple-500/20"
          >
            <div>
              <label className="block text-sm font-semibold mb-2">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 transition text-white placeholder:text-gray-400"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 transition text-white placeholder:text-gray-400"
                placeholder="email@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 transition text-white placeholder:text-gray-400"
                placeholder="Project Discussion"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 transition resize-none text-white placeholder:text-gray-400"
                placeholder="Your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-purple-600 hover:bg-purple-500 py-3 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {resultMessage && (
              <div
                className={`text-center text-sm font-medium p-3 rounded-lg ${
                  resultMessage.includes('successfully')
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}
              >
                {resultMessage}
              </div>
            )}
          </form>
        </div>

        <div className="text-center mt-16 pt-8 border-t border-purple-500/20 mb-0">
          <p className="text-gray-400">&copy; 2025 chill-BDX. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

export default Contact

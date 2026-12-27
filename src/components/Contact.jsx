import React, { useState } from 'react'
import contactImg from '../assets/contact.png'
import { Send } from 'lucide-react'


const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpprkbzz'

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('sent')
        form.reset()
      } else {
        const data = await response.json().catch(() => ({}))
        setStatus('error')
        setErrorMsg(data.error || 'Gagal mengirim pesan. Coba lagi ya.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Koneksi bermasalah. Coba beberapa saat lagi.')
    }
  }

  return (
    <section id='contact' className='py-20 relative overflow-hidden'>
      <div className='container mx-auto px-6 max-w-6xl relative z-10'>
        <div className='text-center mb-6' data-aos='fade-up'>
          <h2 className='text-3xl sm:text-4xl font-bold mb-3 dark:text-white text-gray-900'>
            Get In <span className='text-rose-500 dark:text-rose-400'>Touch</span>
          </h2>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          <form
            onSubmit={handleSubmit}
            className='flex flex-col gap-5 dark:bg-zinc-900/30 bg-white/50 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-100 backdrop-blur-sm w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1'
            data-aos='fade-right'
          >
            <input
              type='text'
              name='name'
              placeholder='Name'
              className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-rose-500 dark:focus:border-rose-400'
              required
              data-aos='fade-up'
              data-aos-delay='100'
            />
            <input
              type='email'
              name='email'
              placeholder='Email'
              className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-rose-500 dark:focus:border-rose-400'
              required
              data-aos='fade-up'
              data-aos-delay='200'
            />
            <textarea
              name='message'
              rows='5'
              placeholder='Message'
              className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-rose-500 dark:focus:border-rose-400'
              required
              data-aos='fade-up'
              data-aos-delay='300'
            />
            <button
              type='submit'
              disabled={status === 'sending'}
              className='inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium text-base bg-linear-to-r from-rose-500 to-rose-400 dark:from-[#3a1f24] dark:to-[#251216] active:scale-98 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-fit'
              data-aos='fade-up'
              data-aos-delay='300'
            >
              <Send size={18} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className='text-sm text-emerald-600 dark:text-emerald-400'>
                Pesan berhasil dikirim! Terima kasih sudah menghubungi.
              </p>
            )}
            {status === 'error' && (
              <p className='text-sm text-rose-600 dark:text-rose-400'>
                {errorMsg}
              </p>
            )}
          </form>

          <div
            className='flex justify-center w-full relative order-1 lg:order-2'
            data-aos='fade-left'
          >
            <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
              <div className='w-75 h-90 rounded-full bg-rose-400/65 dark:bg-rose-500/40 blur-3xl scale-110' />
            </div>
            <img
              src={contactImg}
              alt='Contact'
              className='w-96 h-110 object-cover rounded-3xl relative z-10'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, ShieldAlert, Linkedin } from 'lucide-react';
import { playKeyPress, playSuccess, playAlert } from '@/utils/audio';

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    playKeyPress();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      playAlert();
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('sending');
    playKeyPress();

    try {
      const response = await fetch('https://formsubmit.co/ajax/nanthishvaran17@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Secure Contact Form Submission',
          message: formData.message
        })
      });

      if (!response.ok) {
        throw new Error('Failed to transmit message payload.');
      }

      // Dynamic import canvas-confetti
      const confetti = (await import('canvas-confetti')).default;
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#22d3ee', '#3b82f6', '#8b5cf6']
      });

      setStatus('success');
      playSuccess();
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      playAlert();
      setStatus('error');
      setErrorMessage('Failed to transmit message payload. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_09: INGRESS_CHANNELS
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Secure Communications
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Layout Grid: Details vs Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left max-w-5xl mx-auto">
          
          {/* Left panel: Info Coordinates */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="text-xs font-mono font-bold text-cyber-cyan uppercase tracking-wider">
                TRANSMISSION_COORDINATES:
              </h4>

              {/* Coordinates Cards */}
              <div className="space-y-4 font-mono text-xs">
                {/* Email */}
                <div className="p-4 rounded-xl border border-cyber-cyan/10 bg-black/30 flex gap-4 items-center">
                  <div className="w-9 h-9 rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/5 flex items-center justify-center text-cyber-cyan">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-cyber-slate uppercase">EMAIL_ENDPOINT</div>
                    <a href="mailto:nanthishvaran17@gmail.com" className="text-cyber-text font-bold hover:text-cyber-cyan transition-colors">
                      nanthishvaran17@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 rounded-xl border border-cyber-cyan/10 bg-black/30 flex gap-4 items-center">
                  <div className="w-9 h-9 rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/5 flex items-center justify-center text-cyber-cyan">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-cyber-slate uppercase">PHYSICAL_STATION</div>
                    <div className="text-cyber-text font-bold">Erode, Tamil Nadu, India</div>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="p-4 rounded-xl border border-cyber-cyan/10 bg-black/30 flex gap-4 items-center">
                  <div className="w-9 h-9 rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/5 flex items-center justify-center text-cyber-cyan">
                    <Linkedin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-cyber-slate uppercase">LINKEDIN_VECTOR</div>
                    <a
                      href="https://linkedin.com/in/nanthish-s-cybersec"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyber-text font-bold hover:text-cyber-cyan transition-colors"
                    >
                      linkedin.com/in/nanthish-s-cybersec
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-cyber-violet/25 bg-cyber-violet/5 font-mono text-[10px] text-cyber-slate leading-relaxed">
              [COMM_POLICY] Inbound packets are audited. Responses are typically generated within 24-48 cycles. Master credentials are not cached on public relays.
            </div>
          </div>

          {/* Right panel: Contact Form */}
          <div className="lg:col-span-7">
            <div className="cyber-panel p-6 md:p-8 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                
                {/* Status Banners */}
                {status === 'success' && (
                  <div className="p-4 rounded bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>[SUCCESS] Connection secure. Message transmitted successfully.</span>
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 rounded bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span>[ERROR] {errorMessage}</span>
                  </div>
                )}

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-cyber-slate font-bold uppercase">SENDER_NAME*</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter name..."
                    className="w-full bg-black/40 border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-cyber-slate font-bold uppercase">RETURN_EMAIL_ADDRESS*</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email..."
                    className="w-full bg-black/40 border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-cyber-slate font-bold uppercase">OBJECT_SUBJECT</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject..."
                    className="w-full bg-black/40 border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-cyber-slate font-bold uppercase">MESSAGE_BODY*</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write message details..."
                    className="w-full bg-black/40 border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-lg border border-cyber-cyan bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan hover:scale-[1.02] active:scale-98 transition-all font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <span>TRANSMITTING...</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
                    </>
                  ) : (
                    <>
                      <span>SECURE_TRANSMIT</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certsData, Certification } from '@/data/portfolioData';
import { ShieldAlert, ExternalLink, Calendar, X, Cpu } from 'lucide-react';
import { playKeyPress, playSuccess } from '@/utils/audio';

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'security' | 'programming' | 'networking'>('all');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const filters = [
    { label: 'ALL CERTS', value: 'all' },
    { label: 'SECURITY', value: 'security' },
    { label: 'NETWORKING', value: 'networking' },
    { label: 'PROGRAMMING', value: 'programming' }
  ];

  const handleFilterClick = (val: any) => {
    setActiveFilter(val);
    playKeyPress();
  };

  const handleCertClick = (cert: Certification) => {
    setSelectedCert(cert);
    playSuccess();
  };

  const handleCloseModal = () => {
    setSelectedCert(null);
    playKeyPress();
  };

  const filteredCerts = activeFilter === 'all'
    ? certsData
    : certsData.filter(c => c.category === activeFilter);

  return (
    <section id="certifications" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_05: COMPLIANCE_CREDENTIALS
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Certifications Hub
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Filter tags toolbar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-xl mx-auto font-mono text-xs">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => handleFilterClick(f.value)}
              className={`px-4 py-2 border rounded-lg cursor-pointer transition-all duration-200 ${
                activeFilter === f.value
                  ? 'border-cyber-cyan bg-cyber-cyan/15 text-cyber-cyan font-bold scale-105'
                  : 'border-cyber-cyan/10 bg-cyber-panel text-cyber-slate hover:text-cyber-text hover:border-cyber-cyan/35'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {filteredCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => handleCertClick(cert)}
              className="cyber-panel p-5 rounded-xl border border-cyber-cyan/10 hover:border-cyber-cyan/35 hover:shadow-lg hover:shadow-cyber-cyan/5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-lg bg-cyber-cyan/5 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan">
                  <ShieldAlert className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display text-cyber-text line-clamp-1">
                    {cert.title}
                  </h4>
                  <p className="text-[11px] text-cyber-cyan font-mono mt-0.5">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-cyber-cyan/5 mt-4 flex justify-between items-center text-[10px] font-mono text-cyber-slate">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {cert.date}
                </span>
                <span className="text-cyber-cyan/50 hover:text-cyber-cyan transition-colors">DETAILS_LOG</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. Detailed Modal Overlay */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <motion.div
                onClick={() => handleCloseModal()}
                className="absolute inset-0"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="w-full max-w-md rounded-xl border border-cyber-cyan/30 bg-cyber-panel-glow shadow-2xl relative z-10 p-6 overflow-hidden text-left"
              >
                {/* Header close */}
                <button
                  onClick={handleCloseModal}
                  className="absolute top-4 right-4 text-cyber-slate hover:text-red-400 p-1 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="space-y-4 font-mono text-xs">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-[10px] font-bold text-cyber-cyan uppercase tracking-wider">
                    <Cpu className="w-3.5 h-3.5 animate-pulse" />
                    SECURE CREDENTIALS FILE
                  </div>

                  <h3 className="text-lg font-bold font-display text-cyber-text leading-snug pt-1">
                    {selectedCert.title}
                  </h3>

                  <div className="space-y-2 border-y border-cyber-cyan/10 py-4 my-2 text-cyber-slate">
                    <div className="flex justify-between">
                      <span className="uppercase">ISSUER_CORP:</span>
                      <span className="text-cyber-text font-bold">{selectedCert.issuer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="uppercase">ISSUED_DATE:</span>
                      <span className="text-cyber-text">{selectedCert.date}</span>
                    </div>
                    {selectedCert.credentialId && (
                      <div className="flex justify-between">
                        <span className="uppercase">CREDENTIAL_ID:</span>
                        <span className="text-cyber-cyan font-bold">{selectedCert.credentialId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="uppercase">AUDIT_STATUS:</span>
                      <span className="text-green-400 font-bold">VERIFIED_SECURE</span>
                    </div>
                  </div>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg border border-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/15 text-cyber-cyan text-xs font-bold transition-all text-center"
                    >
                      VERIFY CREDENTIAL FEED
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

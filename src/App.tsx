/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { validateForm } from './utils/validation';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateForm(formData);
    if (result.valid) {
      setIsSubmitted(true);
      setErrors([]);
      // Reset form could happen here or after a timeout
    } else {
      setErrors(result.errors);
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-accent/30 selection:text-ink">
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 py-8 editorial-container bg-base/80 backdrop-blur-sm">
        <div className="flex justify-between items-end border-b border-divider pb-4">
          <div className="font-serif text-xl font-medium tracking-tight">Almost Anything</div>
          <div className="flex gap-8 text-sm uppercase tracking-widest font-medium">
            <a href="#work" className="hover:text-accent transition-colors">What we do</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-32 md:py-48 editorial-container">
          <div className="relative z-10 grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-10">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(48px,10vw,120px)] font-serif leading-[0.9] tracking-tighter mb-8 italic"
              >
                Practical AI <br /> 
                <span className="not-italic">for curious minds.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl text-lg md:text-xl text-ink/70 leading-relaxed"
              >
                We help companies and creatives navigate the frontier of intelligence. 
                Our approach is human-first, training teams to work more effectively 
                with AI tools through lectures, hands-on workshops, and bespoke curricula.
              </motion.p>
            </div>
            
            {/* Grid-breaking element: Floating vertical text */}
            <div className="hidden lg:block absolute -right-4 top-1/2 -rotate-90 origin-right">
              <span className="text-[10px] uppercase tracking-[0.5em] text-accent/40 whitespace-nowrap">
                Est. 2024 — Stockholm, Sweden
              </span>
            </div>
          </div>
        </section>

        {/* Offerings Section */}
        <section id="work" className="py-24 divider-fine editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="text-4xl font-serif mb-6">What we do</h2>
              <p className="text-ink/60">
                AI is no longer a future curiosity—it is a present necessity. 
                We provide the bridge between technical capability and creative intuition.
              </p>
            </div>
            <div className="md:col-span-8 flex flex-col gap-12">
              {[
                { 
                  title: 'Lectures', 
                  desc: 'High-level overviews of the AI landscape, from generative tools to ethical considerations. Perfect for executive teams and large departments.' 
                },
                { 
                  title: 'Workshops', 
                  desc: 'Intensive sessions focused on specific workflows: copywriting, design prototyping, or data analysis. Learn by doing, not just watching.' 
                },
                { 
                  title: 'Bespoke Training', 
                  desc: 'Customized educational programs integrated into your company’s specific stack and culture. Long-term support for evolving needs.' 
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="group relative pb-8 border-b border-divider flex justify-between items-end cursor-default"
                >
                  <div className="max-w-lg">
                    <span className="text-xs font-mono text-accent mb-2 block">0{idx + 1}</span>
                    <h3 className="text-3xl font-serif mb-4">{item.title}</h3>
                    <p className="text-ink/80 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="hidden md:block">
                    <ArrowRight className="w-8 h-8 text-divider group-hover:text-accent transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 bg-ink/5 divider-fine">
          <div className="editorial-container grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 lg:col-span-5">
              <h2 className="text-4xl font-serif mb-8">The Studio</h2>
              <div className="space-y-6 text-lg leading-relaxed text-ink/80">
                <p>
                  Almost Anything was founded on the belief that AI tools are most powerful when 
                  wielded by humans who remain skeptical, creative, and discerning.
                </p>
                <p>
                  Our founder, [Founder Name], has spent over 15 years at the intersection of 
                  technology and culture. With a background in [Founder Background], they 
                  recognized a growing gap between the promise of AI and the practical 
                  reality of professional creative work.
                </p>
                <p>
                  We are based in Stockholm, serving clients internationally across design, 
                  media, architecture, and technology sectors.
                </p>
              </div>
            </div>
            <div className="md:col-span-6 lg:col-start-8 lg:col-span-4 flex justify-center">
              <div className="aspect-[3/4] w-full max-w-sm bg-accent/10 border border-accent/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_70%)]" />
                <span className="text-accent/40 font-serif italic text-xl">Founder Portrait Placeholder</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 divider-fine editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <h2 className="text-4xl font-serif mb-6">Let’s begin.</h2>
              <p className="text-ink/60 mb-8 max-w-sm">
                Whether you’re looking for a one-off keynote or a recursive training 
                partnership, we’d love to hear from you.
              </p>
              <div className="space-y-2 text-sm uppercase tracking-widest text-ink/40 font-medium">
                <p>Joel.Janson.Johansen@gmail.com</p>
                <p>Stockholm, SE</p>
              </div>
            </div>
            
            <div className="md:col-span-7">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="h-full flex flex-col justify-center items-center text-center p-12 border border-divider"
                  >
                    <CheckCircle2 className="w-16 h-16 text-accent mb-6" />
                    <h3 className="text-3xl font-serif mb-4">Message Received</h3>
                    <p className="text-ink/60">We will get back to you shortly, perhaps sooner than you expect.</p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 text-sm uppercase tracking-widest font-semibold border-b border-accent hover:text-accent transition-colors"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-semibold block opacity-50">Your Name</label>
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-transparent border-b border-divider py-3 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-semibold block opacity-50">Email Address</label>
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-transparent border-b border-divider py-3 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-semibold block opacity-50">Company / Studio</label>
                      <input 
                        type="text" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-transparent border-b border-divider py-3 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-semibold block opacity-50">Message</label>
                      <textarea 
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-transparent border-b border-divider py-3 focus:outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>
                    
                    {errors.length > 0 && (
                      <div className="text-sm text-red-600/80 font-medium">
                        {errors.map((error, idx) => (
                          <p key={idx}>{error}</p>
                        ))}
                      </div>
                    )}
                    
                    <button 
                      type="submit"
                      className="bg-accent text-white px-10 py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-ink transition-colors"
                    >
                      Submit Inquiry
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 editorial-container border-t border-divider">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-ink/30 italic">
            © Almost Anything Studio. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-ink/30 font-semibold">
            <a href="#" className="hover:text-accent">Instagram</a>
            <a href="#" className="hover:text-accent">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


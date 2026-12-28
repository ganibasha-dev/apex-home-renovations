import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Reveal from './Reveal';

const projectTypes = ['Kitchen remodel', 'Bathroom renovation', 'Exterior / siding', 'Whole-home project', 'Other'];
const budgets = ['Under $25k', '$25k – $50k', '$50k – $100k', '$100k+', 'Not sure yet'];

interface FormState {
  name: string;
  email: string;
  phone: string;
  project_type: string;
  budget: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  project_type: projectTypes[0],
  budget: budgets[4],
  message: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function QuoteForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (key: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('quote_requests').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      project_type: form.project_type,
      budget: form.budget,
      message: form.message.trim() || null,
    });

    if (error) {
      setErrorMsg("Something went wrong and we couldn't send your request. Please try again, or call us directly.");
      setStatus('error');
      return;
    }

    setForm(initialForm);
    setStatus('success');
  }

  const inputClass =
    'w-full rounded-lg border border-white/15 bg-obsidian-800/60 px-4 py-3 text-sm text-white placeholder:text-navy-400 outline-none backdrop-blur transition-all focus:border-cyan-neon/60 focus:shadow-glow-cyan';

  return (
    <section id="quote" className="relative overflow-hidden bg-obsidian-950 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-cyan-neon/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass glass-edge overflow-hidden rounded-3xl lg:grid lg:grid-cols-5">
            <div className="p-8 sm:p-12 lg:col-span-2 lg:p-14">
              <p className="section-label text-cyan-neon">
                <span className="h-px w-8 bg-cyan-neon" />
                Free consultation
              </p>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                Get your free quote
              </h2>
              <p className="mt-4 leading-relaxed text-navy-300">
                Tell us a little about your project and we'll schedule a walkthrough within two
                business days. No pressure, no obligation — just a clear, itemized estimate.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  'Response within 2 business days',
                  'Free on-site measurement & walkthrough',
                  'Itemized, fixed-price estimates',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-navy-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-neon/40 bg-cyan-neon/10 text-cyan-neon">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-10 border-t border-white/10 pt-6 text-sm text-navy-300">
                Prefer to talk? Call us at{' '}
                <a href="tel:+15550142000" className="font-semibold text-amber-400 hover:text-amber-300">
                  (555) 014-2000
                </a>
              </p>
            </div>

            <div className="border-t border-white/10 bg-obsidian-800/50 p-8 sm:p-12 lg:col-span-3 lg:border-l lg:border-t-0">
              {status === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="h-14 w-14 text-cyan-neon drop-shadow-[0_0_12px_rgba(34,228,255,0.6)]" />
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                    Request received!
                  </h3>
                  <p className="mt-3 max-w-sm text-navy-300">
                    Thanks for reaching out. A member of our team will contact you within two
                    business days to schedule your free walkthrough.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 rounded-lg border border-cyan-neon/40 px-6 py-3 text-sm font-semibold text-cyan-neon transition-all hover:shadow-glow-cyan"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Full name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => set('name')(e.target.value)}
                      placeholder="Jane Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Phone *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => set('phone')(e.target.value)}
                      placeholder="(555) 123-4567"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => set('email')(e.target.value)}
                      placeholder="jane@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="project_type" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Project type *
                    </label>
                    <select
                      id="project_type"
                      required
                      value={form.project_type}
                      onChange={(e) => set('project_type')(e.target.value)}
                      className={inputClass}
                    >
                      {projectTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Budget range
                    </label>
                    <select
                      id="budget"
                      value={form.budget}
                      onChange={(e) => set('budget')(e.target.value)}
                      className={inputClass}
                    >
                      {budgets.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy-100">
                      Project details
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => set('message')(e.target.value)}
                      placeholder="Tell us about your space, timeline, and what you have in mind..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300 sm:col-span-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-8 py-4 text-base font-semibold text-obsidian-950 shadow-glow-amber transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:col-span-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Request My Free Quote
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import React, { useState, Component } from 'react';
/* ── Inline SVG Icons ── */
function Sparkles({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
      <path d="M19 15l.5 2 2 .5-2 .5-.5 2-.5-2-2-.5 2-.5.5-2z" />
    </svg>);

}
function AudioIcon({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 010 7.07" />
      <path d="M19.07 4.93a10 10 0 010 14.14" />
    </svg>);

}
function ShieldCheck({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>);

}
function PlayIcon({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>);

}
function ArrowRight({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>);

}
function CheckIcon({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <polyline points="20 6 9 17 4 12" />
    </svg>);

}
function ClockIcon({ className }: {className?: string;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}>

      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>);

}
/* ── Data ── */
const features = [
{
  icon: Sparkles,
  title: 'AI Simplification',
  desc: 'Turn complex jargon into plain language instantly. Our models understand context, tone, and reading level to rewrite content that anyone can understand.'
},
{
  icon: AudioIcon,
  title: 'Assistive Audio',
  desc: 'High-fidelity voice synthesis for every page. Natural-sounding narration that adapts pace and emphasis for comfortable listening.'
},
{
  icon: ShieldCheck,
  title: 'Compliance Reporting',
  desc: 'Instant PDF audits of accessibility engagement for your legal team. Prove EAA compliance with timestamped, verifiable reports.'
}];

const benefits = [
'Dyslexia-friendly text transformations',
'Low-literacy & plain language support',
'Cognitive ease for complex content',
'Screen reader compatible output',
'Multi-language simplification'];

const logos = [
'NordBank',
'EduGov EU',
'HealthBridge',
'CivicTech',
'OpenFinance'];

const beforeText =
'Pursuant to Article 28 of the GDPR, all sub-processor data processing agreements shall incorporate Standard Contractual Clauses (SCCs) and supplementary Transfer Impact Assessments (TIAs) to ensure cross-border data transfer mechanisms maintain adequate levels of protection as determined by the European Commission.';
const afterPoints = [
'Your data stays protected when shared with partners',
'We use EU-approved legal agreements',
'Cross-border transfers follow strict safety rules',
'Regular assessments ensure ongoing protection'];

/* ── Component ── */
export function App() {
  const [showAfter, setShowAfter] = useState(false);
  return (
    <div
      className="min-h-screen bg-white"
      style={{
        fontFamily: "'Inter', sans-serif"
      }}>

      {/* ━━ Navbar ━━ */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">U</span>
            </div>
            <span className="font-semibold text-slate-900 text-lg tracking-tight">
              Ufahamu
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#demo" className="hover:text-slate-900">
              Demo
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
            Start Free Trial
          </button>
        </div>
      </nav>

      {/* ━━ Hero ━━ */}
      <section className="pt-20 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wide">
              <ClockIcon className="w-3.5 h-3.5" />
              EAA 2025/2026 COMPLIANCE
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Make your website understandable for{' '}
              <span className="text-blue-600">everyone.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-10 max-w-2xl mx-auto">
              One line of code to meet EAA 2026 compliance. Use AI to summarize,
              rephrase, and read your content aloud for users with cognitive and
              visual needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3.5 rounded-xl text-base transition-colors flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 font-medium px-8 py-3.5 rounded-xl text-base border border-slate-200 transition-colors flex items-center justify-center gap-2">
                <PlayIcon className="w-4 h-4" /> Watch Demo
              </button>
            </div>
          </div>

          {/* Browser Mockup */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl shadow-slate-900/20">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                </div>
                <div className="flex-1 mx-8">
                  <div className="bg-slate-700 rounded-md px-4 py-1.5 text-xs text-slate-400 text-center">
                    yourwebsite.com/legal
                  </div>
                </div>
              </div>
              <div className="p-8 bg-white">
                <div className="flex gap-8">
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-100 rounded w-full"></div>
                    <div className="h-3 bg-slate-100 rounded w-full"></div>
                    <div className="h-3 bg-slate-100 rounded w-5/6"></div>
                    <div className="h-8"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-100 rounded w-full"></div>
                    <div className="h-3 bg-slate-100 rounded w-4/5"></div>
                  </div>
                  <div className="w-64 flex-shrink-0">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            U
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-slate-800">
                          Ufahamu
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mb-3">
                        This section simplified:
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <CheckIcon className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-slate-700">
                            Your data is encrypted
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckIcon className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-slate-700">
                            Partners follow strict rules
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckIcon className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-slate-700">
                            You can delete your data anytime
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ Compliance Clock ━━ */}
      <section className="py-6 px-6">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <ClockIcon className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-white font-semibold">
                EAA 2025/2026 Deadline:{' '}
                <span className="text-amber-400">128 Days Left</span>
              </p>
              <p className="text-slate-400 text-sm">
                Is your digital content legally "Perceivable" and
                "Understandable"? We help you prove it.
              </p>
            </div>
          </div>
          <button className="flex-shrink-0 bg-white text-slate-900 font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-slate-100 transition-colors">
            Check Compliance
          </button>
        </div>
      </section>

      {/* ━━ Features ━━ */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm mb-3 tracking-wide uppercase">
              Capabilities
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Everything you need for accessible content
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) =>
            <div
              key={f.title}
              className="p-8 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300">

                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {f.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {f.desc}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ━━ Widget in Action ━━ */}
      <section id="demo" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm mb-3 tracking-wide uppercase">
              See it work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Complex to clear in one click
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Built for real accessibility needs
              </h3>
              <div className="space-y-4">
                {benefits.map((b) =>
                <div key={b} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-slate-700">{b}</span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="flex border-b border-slate-200">
                  <button
                    onClick={() => setShowAfter(false)}
                    className={`flex-1 py-3 text-sm font-medium transition-colors ${!showAfter ? 'bg-white text-slate-900 border-b-2 border-blue-600' : 'bg-slate-50 text-slate-500'}`}>

                    Before
                  </button>
                  <button
                    onClick={() => setShowAfter(true)}
                    className={`flex-1 py-3 text-sm font-medium transition-colors ${showAfter ? 'bg-white text-slate-900 border-b-2 border-blue-600' : 'bg-slate-50 text-slate-500'}`}>

                    After ✨
                  </button>
                </div>
                <div className="p-6 min-h-[220px]">
                  {!showAfter ?
                  <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                        Original Legal Text
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {beforeText}
                      </p>
                    </div> :

                  <div>
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">
                        Simplified by Ufahamu
                      </p>
                      <div className="space-y-3">
                        {afterPoints.map((p) =>
                      <div key={p} className="flex items-start gap-3">
                            <CheckIcon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{p}</span>
                          </div>
                      )}
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ Trust Logos ━━ */}
      <section className="py-16 px-6 border-y border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
            Trusted by forward-thinking organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {logos.map((name) =>
            <span
              key={name}
              className="text-slate-300 font-semibold text-lg tracking-tight">

                {name}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ━━ Pricing Teaser ━━ */}
      <section id="pricing" className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-500 text-lg mb-8">
            Plans starting at{' '}
            <span className="font-semibold text-slate-900">$29/mo</span>. Cancel
            anytime.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3.5 rounded-xl text-base transition-colors inline-flex items-center gap-2">
            Start Free Trial <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ━━ Footer ━━ */}
      <footer className="border-t border-slate-200 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">U</span>
            </div>
            <span className="font-semibold text-slate-900 tracking-tight">
              Ufahamu
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900">
              Product
            </a>
            <a href="#" className="hover:text-slate-900">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-900">
              EAA Guide
            </a>
            <a href="#" className="hover:text-slate-900">
              API Docs
            </a>
          </div>
          <p className="text-sm text-slate-400">
            &copy; 2026 Ufahamu. Built for an accessible web.
          </p>
        </div>
      </footer>
    </div>);

}
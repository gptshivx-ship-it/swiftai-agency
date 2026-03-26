"use client";

import { useState, useEffect } from "react";

/* ─── Navigation ─── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030712]/90 backdrop-blur-xl border-b border-[#1e293b]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center font-bold text-sm">
            S
          </div>
          <span className="text-xl font-bold">
            Swift<span className="text-blue-400">AI</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#services" className="hover:text-white transition-colors">
            Services
          </a>
          <a href="#case-studies" className="hover:text-white transition-colors">
            Case Studies
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </div>
        <a href="#contact" className="btn-primary text-sm !py-2.5 !px-5">
          Get Free Consultation
        </a>
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="hero-grid relative min-h-screen flex items-center pt-20">
      {/* Background blurs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="max-w-4xl">
          <div className="badge mb-6">
            <span className="pulse-dot" />
            Accepting 3 new clients this month
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
            We Build AI Systems That{" "}
            <span className="gradient-text">Print Money</span>{" "}
            For Your Business
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Done-for-you AI automation that saves 20+ hours/week and increases
            revenue by 30%. Live in 7 days or less. No technical skills needed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#contact" className="btn-primary text-lg !py-4 !px-8">
              Book Free Strategy Call
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#case-studies" className="btn-secondary text-lg !py-4 !px-8">
              See Results
            </a>
          </div>

          {/* Social proof stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "47+", label: "Businesses Automated" },
              { value: "$2.1M", label: "Revenue Generated" },
              { value: "7 Days", label: "Avg. Delivery Time" },
              { value: "4.9/5", label: "Client Satisfaction" },
            ].map((s, i) => (
              <div key={i} className="stat-animate" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="text-3xl md:text-4xl font-bold text-white">{s.value}</div>
                <div className="text-sm text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Logos / Trust bar ─── */
function TrustBar() {
  return (
    <section className="border-y border-[#1e293b] py-10">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-slate-500 mb-6 uppercase tracking-widest">
          Trusted by businesses powered by
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 text-slate-600">
          {["OpenAI", "Google AI", "Meta AI", "Anthropic", "Vercel", "Stripe"].map(
            (name) => (
              <span key={name} className="text-lg font-semibold tracking-wide opacity-40 hover:opacity-70 transition-opacity">
                {name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Problem / Agitation ─── */
function Problem() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Your Competitors Are Already Using AI.{" "}
          <span className="text-slate-500">Are You?</span>
        </h2>
        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          While you manually answer reviews, create content, and handle support tickets, businesses using AI are operating at 10x your speed with half the cost.
        </p>
        <div className="grid md:grid-cols-3 gap-6 text-left">
          {[
            {
              icon: "⏰",
              title: "Wasting 20+ Hours/Week",
              desc: "On repetitive tasks that AI handles in seconds. Every hour wasted is revenue lost.",
            },
            {
              icon: "💸",
              title: "Losing Customers Daily",
              desc: "Slow response times kill deals. 78% of customers buy from whoever responds first.",
            },
            {
              icon: "📉",
              title: "Falling Behind Fast",
              desc: "Your competitors adopted AI last quarter. The gap is widening every single day.",
            },
          ].map((item, i) => (
            <div key={i} className="card p-6">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Services ─── */
const services = [
  {
    icon: "⭐",
    title: "AI Review Response System",
    desc: "Automatically respond to every Google, Yelp, and TripAdvisor review within minutes. Personalized, on-brand responses that turn critics into fans.",
    ideal: "Restaurants, Hotels, Local Businesses",
    price: "$500 - $2,000",
    results: "95% faster response time, 4.2x more positive engagement",
    features: [
      "Auto-detect review sentiment",
      "Brand voice customization",
      "Multi-platform integration",
      "Escalation alerts for negative reviews",
      "Weekly analytics dashboard",
    ],
  },
  {
    icon: "📝",
    title: "AI Content Pipeline",
    desc: "Full content production on autopilot. Blog posts, social media, newsletters, and SEO content generated and scheduled automatically.",
    ideal: "Marketing Agencies, E-commerce, Coaches",
    price: "$1,000 - $3,000",
    results: "10x content output, 60% lower production cost",
    features: [
      "AI-powered content calendar",
      "Blog + social media generation",
      "SEO optimization built-in",
      "Brand voice training",
      "Auto-scheduling & publishing",
    ],
  },
  {
    icon: "🤖",
    title: "AI Customer Support Chatbot",
    desc: "24/7 intelligent chatbot that answers questions, books appointments, qualifies leads, and handles support — so your team can focus on closing deals.",
    ideal: "SaaS, E-commerce, Service Businesses",
    price: "$1,500 - $3,000",
    results: "80% reduction in support tickets, 3x faster resolution",
    features: [
      "Natural language understanding",
      "Product/service knowledge base",
      "Lead qualification & capture",
      "Appointment booking integration",
      "Human handoff when needed",
    ],
  },
  {
    icon: "⚡",
    title: "Custom AI Tool Development",
    desc: "Bespoke AI tools built specifically for your workflow. From data analysis dashboards to automated reporting — if it can be automated, we build it.",
    ideal: "Any Business with Repetitive Processes",
    price: "$2,000 - $5,000",
    results: "Custom ROI based on your specific needs",
    features: [
      "Custom AI model training",
      "API integrations",
      "Workflow automation",
      "Real-time dashboards",
      "Ongoing optimization",
    ],
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0f1e]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">Our Services</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            AI Solutions That <span className="gradient-text">Pay For Themselves</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Every system we build has one goal: generate more revenue than it costs within the first 30 days.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div key={i} className="card p-8 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-3xl">{s.icon}</span>
                  <h3 className="text-xl font-bold mt-2">{s.title}</h3>
                </div>
                <span className="text-blue-400 font-bold text-lg whitespace-nowrap">{s.price}</span>
              </div>
              <p className="text-slate-400 mb-4">{s.desc}</p>
              <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-3 mb-4">
                <span className="text-xs text-blue-400 font-medium">PROVEN RESULTS: </span>
                <span className="text-xs text-slate-300">{s.results}</span>
              </div>
              <div className="text-xs text-slate-500 mb-4">
                <strong className="text-slate-400">Ideal for:</strong> {s.ideal}
              </div>
              <ul className="space-y-2 mb-6 flex-1">
                {s.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="btn-primary w-full text-center justify-center !text-sm"
              >
                Get This Service
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Case Studies ─── */
const caseStudies = [
  {
    company: "Bella Vista Italian Restaurant",
    industry: "Restaurant / Hospitality",
    service: "AI Review Response System",
    investment: "$1,200",
    before: {
      reviews: "3.8 stars avg, 48-hour response time",
      problem: "Owner spending 5+ hours/week on reviews, missing most of them",
    },
    after: {
      reviews: "4.6 stars avg, <5 min response time",
      result: "Every review gets a personalized response within minutes",
    },
    roi: "$4,800/month in additional revenue from improved ratings",
    quote: "Our Google rating went from 3.8 to 4.6 in 60 days. The AI responds better than we ever did. Best investment we made this year.",
    author: "Marco D., Owner",
    timeline: "5 days to deploy",
  },
  {
    company: "Greenfield Real Estate Group",
    industry: "Real Estate",
    service: "AI Chatbot + Lead Qualification",
    investment: "$2,500",
    before: {
      reviews: "15% lead response rate, losing leads after hours",
      problem: "Agents couldn't respond to website inquiries fast enough",
    },
    after: {
      reviews: "94% lead response rate, 24/7 qualification",
      result: "Chatbot qualifies, schedules viewings, and captures info instantly",
    },
    roi: "$12,000/month in closed deals from leads that would have been lost",
    quote: "We were losing 60% of our website leads because nobody was available to respond. Now the AI catches every single one. We closed 8 extra deals last quarter.",
    author: "Sarah K., Broker",
    timeline: "7 days to deploy",
  },
  {
    company: "ContentFire Agency",
    industry: "Marketing Agency",
    service: "AI Content Pipeline",
    investment: "$2,800",
    before: {
      reviews: "12 blog posts/month across all clients",
      problem: "Writers overwhelmed, missed deadlines, inconsistent quality",
    },
    after: {
      reviews: "80+ pieces/month, all SEO-optimized",
      result: "AI generates drafts, writers polish — 6x more output",
    },
    roi: "Took on 5 new retainer clients worth $8,500/month total",
    quote: "We went from barely keeping up to having capacity for 5 new clients. The AI writes first drafts that are honestly 80% there. Our writers just refine and ship.",
    author: "David L., Founder",
    timeline: "6 days to deploy",
  },
];

function CaseStudies() {
  return (
    <section id="case-studies" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">Case Studies</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Real Results. <span className="gradient-text">Real Revenue.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            These businesses invested once and now profit every single month.
          </p>
        </div>

        <div className="space-y-8">
          {caseStudies.map((cs, i) => (
            <div key={i} className="card p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{cs.company}</h3>
                  <p className="text-slate-500 text-sm">{cs.industry} &middot; {cs.service}</p>
                </div>
                <div className="flex gap-4">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Investment</div>
                    <div className="text-lg font-bold text-white">{cs.investment}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Delivered in</div>
                    <div className="text-lg font-bold text-blue-400">{cs.timeline}</div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-5">
                  <div className="text-xs font-bold text-red-400 uppercase tracking-wide mb-2">Before SwiftAI</div>
                  <div className="text-white font-medium mb-1">{cs.before.reviews}</div>
                  <div className="text-slate-400 text-sm">{cs.before.problem}</div>
                </div>
                <div className="bg-green-500/5 border border-green-500/10 rounded-xl p-5">
                  <div className="text-xs font-bold text-green-400 uppercase tracking-wide mb-2">After SwiftAI</div>
                  <div className="text-white font-medium mb-1">{cs.after.reviews}</div>
                  <div className="text-slate-400 text-sm">{cs.after.result}</div>
                </div>
              </div>

              <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-4 mb-6">
                <span className="text-blue-400 font-bold text-sm">ROI: </span>
                <span className="text-white font-medium text-sm">{cs.roi}</span>
              </div>

              <blockquote className="border-l-2 border-blue-500/50 pl-4">
                <p className="text-slate-300 italic">&ldquo;{cs.quote}&rdquo;</p>
                <cite className="text-sm text-slate-500 mt-2 block not-italic">
                  &mdash; {cs.author}
                </cite>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
function Process() {
  const steps = [
    {
      num: "01",
      title: "Free Strategy Call",
      desc: "We analyze your business, identify the highest-impact AI opportunity, and create a custom plan. No cost, no obligation.",
      time: "30 minutes",
    },
    {
      num: "02",
      title: "Custom Build",
      desc: "Our team builds your AI system, trains it on your data, and integrates it with your existing tools. You review and approve.",
      time: "3-7 days",
    },
    {
      num: "03",
      title: "Launch & Optimize",
      desc: "We deploy your system, monitor performance, and optimize until you're seeing clear ROI. Includes 30 days of free support.",
      time: "Ongoing",
    },
  ];

  return (
    <section className="py-24 bg-[#0a0f1e]/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">Our Process</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            From Zero to AI-Powered in <span className="gradient-text">7 Days</span>
          </h2>
        </div>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="card p-8 flex flex-col md:flex-row items-start gap-6">
              <div className="text-5xl font-black text-blue-500/20">{step.num}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-400">{step.desc}</p>
              </div>
              <div className="badge whitespace-nowrap">{step.time}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─── */
const pricingTiers = [
  {
    name: "Starter",
    price: "$500",
    desc: "Perfect for small businesses ready to dip their toes into AI automation.",
    features: [
      "1 AI automation system",
      "Basic integration",
      "Brand voice training",
      "14-day support",
      "Setup documentation",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: "$1,500",
    desc: "For businesses serious about using AI to scale operations and revenue.",
    features: [
      "2 AI automation systems",
      "Advanced integrations",
      "Custom training data",
      "30-day support",
      "Performance analytics",
      "Weekly optimization calls",
    ],
    cta: "Most Popular Choice",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$3,500",
    desc: "Complete AI transformation for businesses ready to dominate their market.",
    features: [
      "Unlimited AI systems",
      "Full-stack integration",
      "Custom AI model training",
      "90-day premium support",
      "Dedicated account manager",
      "Priority build queue",
      "Revenue guarantee",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">Investment</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Pricing That <span className="gradient-text">Pays For Itself</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Every client sees positive ROI within 30 days. If you don&apos;t, we work for free until you do.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, i) => (
            <div
              key={i}
              className={`card p-8 flex flex-col ${
                tier.popular ? "pricing-popular glow-border scale-105" : ""
              }`}
            >
              <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-4xl font-extrabold">{tier.price}</span>
                <span className="text-slate-500 text-sm">one-time</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">{tier.desc}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`w-full text-center justify-center ${
                  tier.popular ? "btn-primary" : "btn-secondary"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            All packages include free strategy call &middot; Money-back guarantee &middot; No recurring fees
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const testimonials = [
    {
      quote: "SwiftAI saved our agency. We were drowning in content requests and now AI handles 80% of first drafts. We took on 5 new clients.",
      name: "Jessica M.",
      role: "Marketing Agency Owner",
      rating: 5,
    },
    {
      quote: "The chatbot paid for itself in the first week. It booked 23 appointments while my team was sleeping. Absolute game-changer.",
      name: "Robert T.",
      role: "Dental Practice Manager",
      rating: 5,
    },
    {
      quote: "I was skeptical about AI for our restaurant, but the review system has been incredible. Our rating went from 3.9 to 4.7 in two months.",
      name: "Anna L.",
      role: "Restaurant Owner",
      rating: 5,
    },
    {
      quote: "The custom reporting tool saves me 15 hours every week. What used to take my team a full day now happens automatically overnight.",
      name: "Michael K.",
      role: "E-commerce Director",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-[#0a0f1e]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">Testimonials</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Hear From Businesses <span className="gradient-text">Like Yours</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="flex gap-1 mb-3">
                {Array(t.rating)
                  .fill(0)
                  .map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
              </div>
              <p className="text-slate-300 mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    {
      q: "How quickly can you deliver?",
      a: "Most projects are delivered within 5-7 business days. Simple setups like review response systems can be live in 3 days. Custom AI tools may take up to 14 days depending on complexity.",
    },
    {
      q: "Do I need any technical knowledge?",
      a: "Absolutely not. We handle everything — from building to deployment to training you and your team. You'll get a simple dashboard to monitor your AI systems.",
    },
    {
      q: "What's the ROI I can expect?",
      a: "On average, our clients see 3-10x return on their investment within the first 60 days. For example, a $1,500 chatbot typically generates $5,000+ in captured leads within the first month.",
    },
    {
      q: "Is this a subscription or one-time payment?",
      a: "One-time payment for the build. The AI systems run on affordable APIs (typically $10-50/month in usage costs). No hidden fees, no monthly retainers required.",
    },
    {
      q: "What if I'm not satisfied?",
      a: "We offer unlimited revisions during the project and 30 days of free support after delivery. If you're not seeing ROI within 60 days, we'll rebuild it at no additional cost.",
    },
    {
      q: "Can you integrate with my existing tools?",
      a: "Yes. We integrate with all major platforms — Google Business, Yelp, WordPress, Shopify, HubSpot, Zapier, Slack, and hundreds more through APIs.",
    },
  ];

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge mx-auto mb-4">FAQ</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Got Questions?
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                className="w-full p-5 text-left flex items-center justify-between gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Form ─── */
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    business: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", business: "", service: "", budget: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0f1e]/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="badge mb-4">Get Started</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to <span className="gradient-text">10x Your Business</span> with AI?
            </h2>
            <p className="text-slate-400 mb-8">
              Book your free strategy call. We&apos;ll identify the highest-impact AI opportunity for your business and give you a custom implementation plan — even if you don&apos;t hire us.
            </p>

            <div className="space-y-4">
              {[
                "Free 30-minute strategy session",
                "Custom AI implementation roadmap",
                "ROI projection for your business",
                "No obligation, no hard sell",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 card p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="pulse-dot" />
                <span className="text-sm font-medium">Limited Availability</span>
              </div>
              <p className="text-slate-400 text-sm">
                We only take on 3 new clients per month to ensure premium quality. 2 spots remaining for April 2026.
              </p>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="text-xl font-bold mb-6">Start Your AI Transformation</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="John Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="john@business.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Business Name</label>
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Service Interested In *</label>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service...</option>
                  <option value="review-response">AI Review Response System ($500-$2K)</option>
                  <option value="content-pipeline">AI Content Pipeline ($1K-$3K)</option>
                  <option value="chatbot">AI Customer Support Chatbot ($1.5K-$3K)</option>
                  <option value="custom-tool">Custom AI Tool ($2K-$5K)</option>
                  <option value="not-sure">Not Sure — Need Guidance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Budget Range</label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  <option value="">Select budget...</option>
                  <option value="500-1000">$500 - $1,000</option>
                  <option value="1000-2000">$1,000 - $2,000</option>
                  <option value="2000-5000">$2,000 - $5,000</option>
                  <option value="5000+">$5,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Tell Us About Your Business</label>
                <textarea
                  rows={3}
                  placeholder="What does your business do? What tasks do you want to automate?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary w-full text-center justify-center"
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "sent"
                  ? "Message Sent! We'll Reply Within 24h"
                  : "Book My Free Strategy Call"}
              </button>
              {status === "error" && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Please email us directly at hello@swiftai.agency
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─── */
function CTABanner() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Stop Losing Money to Manual Work
        </h2>
        <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
          Every day without AI automation is revenue left on the table. Book your free strategy call now and see exactly how much you&apos;re leaving behind.
        </p>
        <a href="#contact" className="btn-primary text-lg !py-4 !px-10 inline-flex">
          Claim Your Free Strategy Call
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <p className="text-slate-600 text-sm mt-4">No credit card. No commitment. Just results.</p>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-[#1e293b] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center font-bold text-xs">
              S
            </div>
            <span className="text-lg font-bold">
              Swift<span className="text-blue-400">AI</span>{" "}
              <span className="text-slate-600 text-sm font-normal">Agency</span>
            </span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#case-studies" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm text-slate-600">
            &copy; 2026 SwiftAI Agency. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─── */
export default function AgencyPage() {
  return (
    <>
      <Nav />
      <Hero />
      <TrustBar />
      <Problem />
      <Services />
      <CaseStudies />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTABanner />
      <Footer />
    </>
  );
}

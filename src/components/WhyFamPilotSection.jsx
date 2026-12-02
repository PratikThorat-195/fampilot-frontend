
import {
  LayoutDashboard,
  Clock3,
  BrainCircuit,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const benefits = [
  {
    icon: LayoutDashboard,
    title: 'Everything in One Place',
    description: 'Keep important family information organized through one central dashboard.',
  },
  {
    icon: Clock3,
    title: 'Save Time',
    description: 'Spend less time searching through scattered records and documents.',
  },
  {
    icon: BrainCircuit,
    title: 'Intelligent Insights',
    description: 'Explore your information with assistance from AI-powered capabilities.',
  },
  {
    icon: Users,
    title: 'Family-focused Planning',
    description: 'Bring everyday responsibilities and long-term family goals into one view.',
  },
];

function WhyFamPilotSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Start the card animations when the section enters the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#F2F8FF] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      {/* Animation styles */}
      <style>{`
        @keyframes headingReveal {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-card,
          .why-heading {
            transition: none !important;
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div
          className={`why-heading mx-auto mb-14 max-w-2xl text-center transition-all duration-700 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-5 opacity-0'
          }`}
        >
          <span className="inline-flex rounded-full bg-[#E1F3FF] px-4 py-2 text-xs font-bold tracking-widest text-[#1768F5]">
            WHY FAMPILOT
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#07152F] sm:text-4xl">
            One Platform.
            <span className="block text-[#1768F5]">
              A More Organized Family Life.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#64748B] sm:text-base">
            Simplify the way you organize, understand and plan the important
            things in your family's life.
          </p>
        </div>

        {/* BENEFIT CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                style={{ transitionDelay: `${index * 160}ms` }}
                className={`why-card group relative overflow-hidden rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-[0_4px_15px_-12px_rgba(7,21,47,0.15)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#42C5FF] hover:shadow-[0_18px_35px_-15px_rgba(18,51,107,0.20)] ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                {/* Subtle decorative corner highlight */}
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#E1F3FF] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                {/* ICON */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1F3FF] text-[#1768F5] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#1768F5] group-hover:text-white">
                  <Icon size={23} />
                </div>

                {/* TITLE */}
                <h3 className="relative mt-6 text-base font-bold text-[#07152F] transition-colors duration-300 group-hover:text-[#1768F5]">
                  {benefit.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="relative mt-3 text-sm leading-7 text-[#64748B]">
                  {benefit.description}
                </p>

                {/* BENEFIT INDICATOR */}
                <div className="relative mt-5 flex items-center gap-2 text-xs font-semibold text-[#1768F5]">
                  <CheckCircle2
                    size={15}
                    className="transition-transform duration-300 group-hover:scale-125"
                  />
                  Designed for families
                </div>

                {/* Bottom animated accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-gradient-to-r from-[#1768F5] to-[#42C5FF] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyFamPilotSection;


import { UserPlus, LayoutDashboard, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Your Account',
    description:
      'Set up your FamPilot account and create a secure space for managing your family’s important information.',
  },
  {
    number: '02',
    icon: LayoutDashboard,
    title: 'Organize Your Family',
    description:
      'Bring your finances, expenses, insurance, household details and investments together in one place.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Make Smarter Decisions',
    description:
      'Use intelligent insights and your family dashboard to understand your finances and plan ahead.',
  },
];

function HowItWorksSection() {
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

    // Clean up the observer when the component unmounts.
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="
            inline-block rounded-full
            bg-[#E5F5FF] px-4 py-2
            text-xs font-bold tracking-widest
            text-[#1768F5]
          ">
            HOW IT WORKS
          </span>

          <h2 className="
            mt-4 text-3xl font-bold
            tracking-tight text-[#07152F]
            sm:text-4xl
          ">
            Your Family's Future,
            <span className="block text-[#1768F5]">
              Simplified in Three Steps.
            </span>
          </h2>

          <p className="
            mt-5 text-sm leading-7
            text-[#64748B] sm:text-base
          ">
            Getting started with FamPilot is simple. Bring your family's
            important information together and manage it with confidence.
          </p>
        </div>

        {/* Step Cards */}
        <div className="relative grid gap-6 md:grid-cols-3">

          {/* Animated connecting line on desktop */}
          <div className="
            pointer-events-none absolute
            left-[16.66%] right-[16.66%] top-6
            hidden h-[2px] overflow-hidden
            bg-[#DCEBFA] md:block
          ">
            <div
              className={`
                h-full bg-gradient-to-r
                from-[#1768F5] to-[#42C5FF]
                transition-transform duration-[1400ms] ease-out
                ${isVisible ? 'translate-x-0' : '-translate-x-full'}
              `}
            />
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                style={{ transitionDelay: `${index * 200}ms` }}
                className={`
                  group relative rounded-2xl
                  border border-[#DCEBFA]
                  bg-gradient-to-br from-white to-[#F4FAFF]
                  p-7
                  shadow-[0_4px_15px_-12px_rgba(7,21,47,0.15)]
                  transition-all duration-700 ease-out
                  hover:-translate-y-2
                  hover:border-[#42C5FF]
                  hover:shadow-[0_18px_35px_-15px_rgba(18,51,107,0.22)]
                  ${isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                  }
                `}
              >

                {/* Number and Icon */}
                <div className="relative z-10 flex items-center justify-between">

                  <div className="
                    flex h-12 w-12 items-center
                    justify-center rounded-xl
                    bg-[#E5F5FF] text-[#1768F5]
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:rotate-6
                    group-hover:bg-[#1768F5]
                    group-hover:text-white
                  ">
                    <Icon size={23} />
                  </div>

                  <span className="
                    text-3xl font-extrabold
                    text-[#DCEBFA]
                    transition-colors duration-300
                    group-hover:text-[#42C5FF]
                  ">
                    {step.number}
                  </span>
                </div>

                {/* Step Heading */}
                <h3 className="
                  mt-7 text-lg font-bold
                  text-[#07152F]
                  transition-colors duration-300
                  group-hover:text-[#1768F5]
                ">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="
                  mt-3 text-sm leading-7
                  text-[#64748B]
                ">
                  {step.description}
                </p>

                {/* Bottom Accent */}
                <div className="
                  mt-6 h-1 w-10 rounded-full
                  bg-[#42C5FF]
                  transition-all duration-300
                  group-hover:w-20
                  group-hover:bg-[#1768F5]
                " />

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;

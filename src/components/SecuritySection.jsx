
import {
  LockKeyhole,
  ShieldCheck,
  UserCheck,
  Database,
  CheckCircle2,
  Fingerprint,
  KeyRound,
  ArrowRight,
} from 'lucide-react';

const securityFeatures = [
  {
    icon: LockKeyhole,
    title: 'Secure Authentication',
    description: 'Protect account access with secure authentication and password hashing.',
  },
  {
    icon: ShieldCheck,
    title: 'Data Protection',
    description: 'Build safeguards around sensitive family and financial information.',
  },
  {
    icon: UserCheck,
    title: 'Access Control',
    description: 'Design access permissions so users can access only the information they are authorized to view.',
  },
  {
    icon: Database,
    title: 'Responsible Data Handling',
    description: 'Keep data handling, storage and access practices transparent and controlled.',
  },
];

function SecuritySection() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">

      {/* Security animation styles */}
      <style>{`
        @keyframes shieldPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(66, 197, 255, 0.25);
          }
          50% {
            transform: scale(1.06);
            box-shadow: 0 0 0 18px rgba(66, 197, 255, 0);
          }
        }

        @keyframes securityRing {
          0% {
            transform: scale(0.75);
            opacity: 0;
          }
          45% {
            opacity: 0.7;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        @keyframes lockUnlock {
          0%, 15%, 100% {
            transform: translateY(0);
          }
          25%, 40% {
            transform: translateY(-5px);
          }
          50%, 90% {
            transform: translateY(0);
          }
        }

        @keyframes dataFlow {
          0% {
            transform: translateX(-12px);
            opacity: 0;
          }
          30%, 75% {
            opacity: 1;
          }
          100% {
            transform: translateX(12px);
            opacity: 0;
          }
        }

        @keyframes statusAppear {
          0%, 20% {
            opacity: 0;
            transform: translateY(5px);
          }
          35%, 85% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes borderGlow {
          0%, 100% {
            border-color: rgba(66, 197, 255, 0.15);
          }
          50% {
            border-color: rgba(66, 197, 255, 0.6);
          }
        }

        .security-shield {
          animation: shieldPulse 3s ease-in-out infinite;
        }

        .security-ring {
          animation: securityRing 3s ease-out infinite;
        }

        .security-lock {
          animation: lockUnlock 5s ease-in-out infinite;
        }

        .security-data {
          animation: dataFlow 2s ease-in-out infinite;
        }

        .security-status {
          animation: statusAppear 5s ease-in-out infinite;
        }

        .security-border {
          animation: borderGlow 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .security-shield,
          .security-ring,
          .security-lock,
          .security-data,
          .security-status,
          .security-border {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT SIDE - SECURITY FEATURES */}
          <div>
            <span className="inline-flex rounded-full bg-[#E1F3FF] px-4 py-2 text-xs font-bold tracking-widest text-[#1768F5]">
              YOUR TRUST MATTERS
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#07152F] sm:text-4xl">
              Your Family's Data.
              <span className="block text-[#1768F5]">Your Control.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
              Family information deserves careful protection. FamPilot is
              being designed with security, controlled access and responsible
              data handling at its foundation.
            </p>

            {/* SECURITY CAPABILITIES */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {securityFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="group flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E1F3FF] text-[#1768F5] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#1768F5] group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#07152F]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-[#64748B]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE - ANIMATED SECURITY VISUAL */}
          <div className="relative overflow-hidden rounded-3xl bg-[#07152F] p-8 text-white shadow-2xl shadow-[#12336B]/20 sm:p-10">

            {/* Background decoration */}
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#1768F5]/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#42C5FF]/10 blur-3xl" />

            <div className="relative">

              {/* ANIMATED SHIELD */}
              <div className="flex justify-center py-5">
                <div className="relative flex h-40 w-40 items-center justify-center">

                  {/* Expanding security rings */}
                  <div className="security-ring absolute inset-3 rounded-full border border-[#42C5FF]/50" />
                  <div className="security-ring absolute inset-3 rounded-full border border-[#42C5FF]/40 [animation-delay:1.5s]" />

                  {/* Shield icon */}
                  <div className="security-shield relative z-10 flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#1768F5] to-[#12336B] text-white">
                    <ShieldCheck size={62} strokeWidth={1.5} />
                  </div>

                  {/* Floating verified icon */}
                  <div className="absolute right-0 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#42C5FF]/40 bg-[#12336B] text-[#42C5FF]">
                    <CheckCircle2 size={19} />
                  </div>

                  <div className="absolute bottom-4 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#42C5FF]/40 bg-[#12336B] text-[#42C5FF]">
                    <LockKeyhole size={17} />
                  </div>
                </div>
              </div>

              {/* SECURITY HEADING */}
              <div className="text-center">
                <h3 className="text-2xl font-bold">
                  Built Around Trust
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-blue-100/80">
                  Our goal is to make managing family information convenient
                  without compromising on privacy and security.
                </p>
              </div>

              {/* SECURITY PROCESS VISUAL */}
              <div className="security-border mt-8 rounded-2xl border border-[#42C5FF]/20 bg-white/5 p-5">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1768F5]/20 text-[#42C5FF]">
                      <Fingerprint size={22} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        Security Verification
                      </p>
                      <p className="text-xs text-blue-200/60">
                        Authentication and access control
                      </p>
                    </div>
                  </div>

                  <div className="security-status flex items-center gap-1.5 rounded-full bg-[#42C5FF]/10 px-3 py-1.5 text-xs font-semibold text-[#42C5FF]">
                    <CheckCircle2 size={13} />
                    Verified
                  </div>
                </div>

                {/* DATA FLOW */}
                <div className="mt-6 flex items-center justify-between gap-2">

                  <div className="flex flex-1 flex-col items-center gap-2 rounded-xl bg-white/5 p-3">
                    <UserCheck size={23} className="text-[#42C5FF]" />
                    <span className="text-[10px] text-blue-100/80">
                      User
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <ArrowRight size={17} className="text-[#42C5FF]" />
                    <div className="flex gap-1">
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF]" />
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF] [animation-delay:0.3s]" />
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF] [animation-delay:0.6s]" />
                    </div>
                  </div>

                  <div className="security-lock flex flex-1 flex-col items-center gap-2 rounded-xl bg-[#1768F5]/20 p-3">
                    <KeyRound size={23} className="text-[#42C5FF]" />
                    <span className="text-[10px] text-blue-100/80">
                      Secure Access
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <ArrowRight size={17} className="text-[#42C5FF]" />
                    <div className="flex gap-1">
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF]" />
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF] [animation-delay:0.3s]" />
                      <span className="security-data h-1 w-1 rounded-full bg-[#42C5FF] [animation-delay:0.6s]" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col items-center gap-2 rounded-xl bg-white/5 p-3">
                    <Database size={23} className="text-[#42C5FF]" />
                    <span className="text-[10px] text-blue-100/80">
                      Data
                    </span>
                  </div>
                </div>
              </div>

              {/* SECURITY PRIORITY */}
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <LockKeyhole className="mt-0.5 shrink-0 text-[#42C5FF]" size={21} />

                <div>
                  <span className="text-sm font-semibold">
                    Security-first design approach
                  </span>

                  <p className="mt-2 text-xs leading-6 text-blue-100/70">
                    Authentication, authorization, encryption and secure
                    communication are key engineering priorities.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SecuritySection;

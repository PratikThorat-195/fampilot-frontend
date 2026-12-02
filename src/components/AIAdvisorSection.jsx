
import {
  Sparkles,
  MessageCircle,
  Wallet,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Bot,
  UserRound,
  Smile,
  CheckCircle2,
  Target,
  ChartNoAxesCombined,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const capabilities = [
  {
    icon: Wallet,
    title: 'Understand Your Expenses',
    description: 'Get clear explanations of spending patterns and monthly budgets.',
  },
  {
    icon: TrendingUp,
    title: 'Plan Financial Goals',
    description: 'Explore savings goals and understand possible ways to improve your financial planning.',
  },
  {
    icon: ShieldCheck,
    title: 'Stay Organized',
    description: 'Find relevant insurance, household and family information more easily.',
  },
];

const growthSteps = [
  {
    number: '01',
    title: 'Understand',
    description: 'Analyze your current financial situation.',
    icon: Wallet,
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Set realistic family goals.',
    icon: Target,
  },
  {
    number: '03',
    title: 'Improve',
    description: 'Discover opportunities to save better.',
    icon: TrendingUp,
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Build a stronger financial future.',
    icon: ChartNoAxesCombined,
  },
];

function AIAdvisorSection() {
  return (
    <section className="overflow-hidden bg-[#F2F8FF] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      {/* Animation styles for the AI conversation and growth journey */}
      <style>{`
        @keyframes chatScroll {
          0%, 10% {
            transform: translateY(0);
          }
          20%, 85% {
            transform: translateY(-105px);
          }
          95%, 100% {
            transform: translateY(0);
          }
        }

        @keyframes messageAppear {
          0%, 10% {
            opacity: 0;
            transform: translateY(16px);
          }
          18%, 90% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
          }
        }

        @keyframes typing {
          0%, 60%, 100% {
            opacity: 0.35;
            transform: translateY(0);
          }
          30% {
            opacity: 1;
            transform: translateY(-4px);
          }
        }

        @keyframes smileAppear {
          0%, 55% {
            opacity: 0;
            transform: scale(0.6) rotate(-12deg);
          }
          68%, 90% {
            opacity: 1;
            transform: scale(1) rotate(0);
          }
          100% {
            opacity: 0;
            transform: scale(0.8);
          }
        }

        @keyframes growthFill {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        @keyframes growthBar {
          from {
            height: 10%;
          }
          to {
            height: var(--bar-height);
          }
        }

        @keyframes floatCard {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .chat-scroll-track {
          animation: chatScroll 12s ease-in-out infinite;
        }

        .chat-message {
          animation: messageAppear 12s ease-in-out infinite;
        }

        .chat-typing-dot {
          animation: typing 1s ease-in-out infinite;
        }

        .chat-typing-dot:nth-child(2) {
          animation-delay: 0.15s;
        }

        .chat-typing-dot:nth-child(3) {
          animation-delay: 0.3s;
        }

        .user-smile {
          animation: smileAppear 12s ease-in-out infinite;
        }

        .growth-progress {
          animation: growthFill 3s ease-out 1s both;
        }

        .growth-bar {
          animation: growthBar 2s ease-out 1.5s both;
        }

        .growth-floating {
          animation: floatCard 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .chat-scroll-track,
          .chat-message,
          .chat-typing-dot,
          .user-smile,
          .growth-progress,
          .growth-bar,
          .growth-floating {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* LEFT SIDE - AI ADVISOR INTRODUCTION */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E1F3FF] px-4 py-2 text-xs font-bold tracking-wide text-[#1768F5]">
            <Sparkles size={15} />
            INTRODUCING AI FAMILY ADVISOR
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#07152F] sm:text-4xl">
            Meet Your Intelligent
            <span className="block text-[#1768F5]">Family Assistant.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#64748B] sm:text-base">
            Your family's information deserves more than storage.
            FamPilot's AI Family Advisor is designed to help you understand
            your information, explore insights and make more informed plans.
          </p>

          {/* AI CAPABILITIES */}
          <div className="mt-8 space-y-6">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="group flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1768F5] shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#1768F5] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#07152F]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            to="/register"
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#1768F5] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition duration-300 hover:-translate-y-1 hover:bg-[#12336B]"
          >
            Get Started <ArrowRight size={17} />
          </Link>
        </div>

        {/* RIGHT SIDE - ANIMATED AI EXPERIENCE */}
        <div className="relative">

          {/* AI CHAT CARD */}
          <div className="relative overflow-hidden rounded-3xl bg-[#07152F] p-5 text-white shadow-2xl shadow-[#12336B]/20 sm:p-7">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#1768F5]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#42C5FF]/10 blur-3xl" />

            {/* CHAT HEADER */}
            <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1768F5] to-[#42C5FF]">
                  <Sparkles size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">FamPilot AI</h3>
                  <p className="text-xs text-[#A9DFFF]">
                    Your Family Advisor
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[#42C5FF]/20 bg-[#42C5FF]/10 px-3 py-1 text-xs text-[#42C5FF]">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#42C5FF]" />
                Concept Preview
              </span>
            </div>

            {/* ANIMATED CHAT WINDOW */}
            <div className="relative mt-6 h-[290px] overflow-hidden">

              {/* Chat messages move upward to simulate a live conversation */}
              <div className="chat-scroll-track space-y-5">

                {/* USER QUESTION */}
                <div className="chat-message flex justify-end gap-2">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#1768F5] p-4 text-sm leading-6 shadow-lg shadow-blue-950/20">
                    How can I better understand my monthly family expenses?
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#12336B]">
                    <UserRound size={17} className="text-[#A9DFFF]" />
                  </div>
                </div>

                {/* AI TYPING INDICATOR */}
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1768F5]">
                    <Bot size={17} />
                  </div>

                  <div className="flex items-center gap-1 rounded-xl bg-white/10 px-4 py-3">
                    <span className="chat-typing-dot h-2 w-2 rounded-full bg-[#42C5FF]" />
                    <span className="chat-typing-dot h-2 w-2 rounded-full bg-[#42C5FF]" />
                    <span className="chat-typing-dot h-2 w-2 rounded-full bg-[#42C5FF]" />
                  </div>
                </div>

                {/* AI SOLUTION */}
                <div className="chat-message flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1768F5]">
                    <Sparkles size={16} />
                  </div>

                  <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white/10 p-4 text-sm leading-6 text-blue-50">
                    <div className="mb-2 flex items-center gap-2 font-semibold text-white">
                      FamPilot AI
                      <CheckCircle2 size={14} className="text-[#42C5FF]" />
                    </div>

                    Here's a simple way to get started:

                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="shrink-0 text-[#42C5FF]" />
                        Review your monthly spending categories.
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="shrink-0 text-[#42C5FF]" />
                        Identify areas where you can save.
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="shrink-0 text-[#42C5FF]" />
                        Set a realistic monthly savings goal.
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#42C5FF]/20 bg-[#1768F5]/15 p-3">
                      <p className="text-xs font-semibold text-[#42C5FF]">
                        AI SUGGESTION
                      </p>
                      <p className="mt-1 text-sm text-white">
                        Start by tracking your expenses for 30 days to discover
                        where your money goes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* USER SMILING AFTER RECEIVING ADVICE */}
                <div className="user-smile flex items-center justify-end gap-2">
                  <div className="rounded-2xl rounded-tr-sm bg-[#E1F3FF] px-4 py-3 text-sm font-medium text-[#12336B]">
                    That makes sense! Thank you 😊
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5F7E8] text-[#12336B]">
                    <Smile size={21} />
                  </div>
                </div>

              </div>
            </div>

            {/* CHAT INPUT VISUAL */}
            <div className="relative mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-sm text-slate-400">
                Ask your Family Advisor...
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1768F5]">
                <ArrowRight size={16} />
              </div>
            </div>

            <p className="relative mt-4 text-center text-xs text-slate-400">
              Illustrative conversation · AI capabilities planned for implementation
            </p>
          </div>

          {/* FAMILY GROWTH ROADMAP */}
          <div className="growth-floating relative mt-6 rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xl shadow-[#12336B]/10 sm:p-6">

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E1F3FF] text-[#1768F5]">
                    <TrendingUp size={19} />
                  </div>
                  <h3 className="font-bold text-[#07152F]">
                    Your Family Growth Journey
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-5 text-[#64748B]">
                  Turn better understanding into smarter financial habits.
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[#E1F3FF] px-3 py-1 text-xs font-semibold text-[#1768F5]">
                4 Steps
              </span>
            </div>

            {/* GROWTH STEPS */}
            <div className="relative mt-7 grid grid-cols-4 gap-2">

              {/* Progress line behind the step icons */}
              <div className="absolute left-[12%] right-[12%] top-5 h-1 rounded-full bg-[#E5EEF8]">
                <div className="growth-progress h-full rounded-full bg-gradient-to-r from-[#1768F5] to-[#42C5FF]" />
              </div>

              {growthSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div key={step.number} className="relative z-10 text-center">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCEBFA] bg-white text-[#1768F5] shadow-sm transition duration-300 hover:scale-110 hover:bg-[#1768F5] hover:text-white">
                      <Icon size={18} />
                    </div>

                    <p className="mt-3 text-xs font-bold text-[#07152F]">
                      {step.title}
                    </p>

                    <p className="mt-1 hidden text-[10px] leading-4 text-[#64748B] sm:block">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* GROWTH CHART */}
            <div className="mt-6 flex items-end justify-between rounded-xl bg-[#F2F8FF] px-4 pb-3 pt-4">
              <div>
                <p className="text-xs font-semibold text-[#12336B]">
                  Better habits. Stronger future.
                </p>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  Illustrative growth journey
                </p>
              </div>

              <div className="flex h-12 items-end gap-1.5">
                {[25, 38, 48, 65, 78, 100].map((height, index) => (
                  <div
                    key={index}
                    className="growth-bar w-3 rounded-t-sm bg-gradient-to-t from-[#1768F5] to-[#42C5FF]"
                    style={{ '--bar-height': `${height}%` }}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default AIAdvisorSection;

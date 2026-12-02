
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

function FinalCTASection() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

      {/* CTA animation styles */}
      <style>{`
        @keyframes ctaFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(18px, -15px) scale(1.1);
          }
        }

        @keyframes ctaPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(66, 197, 255, 0.2);
          }
          50% {
            transform: scale(1.08);
            box-shadow: 0 0 0 12px rgba(66, 197, 255, 0);
          }
        }

        @keyframes ctaReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ctaShine {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        .cta-float {
          animation: ctaFloat 7s ease-in-out infinite;
        }

        .cta-sparkle {
          animation: ctaPulse 3s ease-in-out infinite;
        }

        .cta-content {
          animation: ctaReveal 0.9s ease-out both;
        }

        .cta-button {
          background-size: 200% 200%;
          animation: ctaShine 4s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .cta-float,
          .cta-sparkle,
          .cta-content,
          .cta-button {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#07152F] via-[#12336B] to-[#07152F] px-6 py-14 text-center text-white shadow-xl shadow-[#12336B]/15 sm:px-12 sm:py-16">

        {/* Animated background glow */}
        <div className="cta-float absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#1768F5]/40 blur-3xl" />

        <div className="cta-float absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-[#42C5FF]/25 blur-3xl [animation-delay:2s]" />

        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#42C5FF] to-transparent" />

        <div className="cta-content relative mx-auto max-w-2xl">

          {/* ANIMATED ICON */}
          <div className="cta-sparkle mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#42C5FF]/30 bg-[#1768F5]/20 text-[#42C5FF]">
            <Sparkles size={25} />
          </div>

          {/* HEADING */}
          <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
            Take the First Step Towards
            <span className="block bg-gradient-to-r from-[#42C5FF] to-white bg-clip-text text-transparent">
              a More Organized Family Life.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Bring your family's important information together and start
            building a smarter way to manage tomorrow.
          </p>

          {/* CTA BUTTON */}
          <Link
            to="/register"
            className="cta-button mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-white via-[#E1F3FF] to-white px-7 py-3.5 text-sm font-bold text-[#12336B] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Create Your Free Account
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* TAGLINE */}
          <p className="mt-5 text-xs text-blue-100/70">
            Together for a Brighter Tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FinalCTASection;

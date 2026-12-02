
import ServicesSection from "../components/ServicesSection";
import HowItWorksSection from "../components/HowItWorksSection";
import AIAdvisorSection from "../components/AIAdvisorSection";
import SecuritySection from "../components/SecuritySection";
import WhyFamPilotSection from "../components/WhyFamPilotSection";
import FinalCTASection from "../components/FinalCTASection";
import Footer from "../components/Footer";

import {
    Wallet,
    ChartNoAxesColumnIncreasing,
    ShieldCheck,
    House,
    Landmark,
    TrendingUp,
    Building2,
    Sparkles,
    Play,
    ArrowRight,
    Search,
    Bell,
    Moon,
    PiggyBank,
    Receipt,
    Settings,
    LayoutDashboard,
    ChevronDown,
    Info,
} from "lucide-react";

// ==========================================
// FEATURE CARDS
// ==========================================

const features = [
    { title: "Finance", subtitle: "Management", icon: Wallet },
    { title: "Expense", subtitle: "Management", icon: ChartNoAxesColumnIncreasing },
    { title: "Insurance", subtitle: "Management", icon: ShieldCheck },
    { title: "Home", subtitle: "Management", icon: House },
    { title: "Banking", subtitle: "Management", icon: Landmark },
    { title: "Investment", subtitle: "Management", icon: TrendingUp },
    { title: "Property", subtitle: "Management", icon: Building2 },
    { title: "AI Family", subtitle: "Advisor", icon: Sparkles },
];

// ==========================================
// DASHBOARD SIDEBAR ITEMS
// ==========================================

const sidebarItems = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Finance", icon: Wallet },
    { label: "Expenses", icon: Receipt },
    { label: "Insurance", icon: ShieldCheck },
    { label: "Home", icon: House },
    { label: "Banking", icon: Landmark },
    { label: "Investments", icon: TrendingUp },
    { label: "Property", icon: Building2 },
    { label: "AI Advisor", icon: Sparkles },
];

// ==========================================
// FINANCIAL GROWTH CHART
// ==========================================

function FinancialGrowthChart() {
    return (
        <div className="
            rounded-2xl border border-[#42C5FF]/15
            bg-[#0B2442] p-3
        ">

            <div className="
                mb-2 flex flex-wrap items-center
                justify-between gap-2
            ">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">
                        Financial Growth
                    </h3>
                    <Info size={14} className="text-[#42C5FF]" />
                </div>

                <div className="flex gap-2 text-[10px]">
                    <span className="
                        rounded-full bg-[#1768F5]
                        px-3 py-1 font-semibold text-white
                    ">
                        1 Year
                    </span>
                    <span className="text-blue-200">6 Months</span>
                    <span className="text-blue-200">3 Months</span>
                </div>
            </div>

            {/* SVG chart illustration */}
            <div className="relative w-full">
                <svg
                    viewBox="0 0 600 180"
                    className="h-[105px] w-full"
                    role="img"
                    aria-label="Illustrative financial growth chart"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="growthGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop offset="0%" stopColor="#42C5FF" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#42C5FF" stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    {/* Horizontal grid lines */}
                    {[30, 65, 100, 135].map((y) => (
                        <line
                            key={y}
                            x1="5"
                            y1={y}
                            x2="590"
                            y2={y}
                            stroke="#42C5FF"
                            strokeOpacity="0.13"
                            strokeDasharray="5 6"
                        />
                    ))}

                    {/* Chart filled area */}
                    <path
                        d="
                            M 5 125
                            C 45 105, 60 115, 90 100
                            S 145 88, 180 96
                            S 230 100, 265 80
                            S 320 65, 355 73
                            S 410 60, 445 52
                            S 500 25, 590 15
                            L 590 160 L 5 160 Z
                        "
                        fill="url(#growthGradient)"
                    />

                    {/* Chart line */}
                    <path
                        d="
                            M 5 125
                            C 45 105, 60 115, 90 100
                            S 145 88, 180 96
                            S 230 100, 265 80
                            S 320 65, 355 73
                            S 410 60, 445 52
                            S 500 25, 590 15
                        "
                        fill="none"
                        stroke="#42C5FF"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />

                    {/* Chart data points */}
                    {[
                        [5, 125], [90, 100], [180, 96],
                        [265, 80], [355, 73], [445, 52], [590, 15],
                    ].map(([x, y]) => (
                        <circle
                            key={`${x}-${y}`}
                            cx={x}
                            cy={y}
                            r="3.5"
                            fill="#FFFFFF"
                            stroke="#42C5FF"
                            strokeWidth="2"
                        />
                    ))}
                </svg>

                {/* Month labels */}
                <div className="
                    flex justify-between px-1
                    text-[10px] text-blue-200/70
                ">
                    {["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
                        (month) => <span key={month}>{month}</span>
                    )}
                </div>
            </div>
        </div>
    );
}

// ==========================================
// DASHBOARD SUMMARY CARD
// ==========================================

function SummaryCard({ icon: Icon, title, amount }) {
    return (
        <div className="
            flex min-w-0 items-center gap-3
            rounded-xl border border-[#42C5FF]/15
            bg-[#0B2B4D] p-2.5
        ">
            <div className="
                flex h-9 w-9 shrink-0 items-center
                justify-center rounded-xl
                bg-[#1768F5]/20 text-[#42C5FF]
            ">
                <Icon size={21} />
            </div>

            <div className="min-w-0">
                <p className="text-[10px] text-blue-200/80 sm:text-xs">
                    {title}
                </p>
                <p className="truncate text-sm font-bold text-white sm:text-base">
                    {amount}
                </p>
            </div>
        </div>
    );
}

// ==========================================
// MAIN FAMPILOT DASHBOARD
// ==========================================

function FamPilotDashboard() {
    return (
        <div className="
            h-full w-full overflow-hidden
            rounded-[22px]
            border border-[#42C5FF]/50
            bg-[#07152F]
            shadow-[0_20px_45px_rgba(7,21,47,0.22)]
        ">

            <div className="
                grid h-full min-h-0
                grid-cols-1
                md:grid-cols-[145px_minmax(0,1fr)]
            ">

                {/* DASHBOARD SIDEBAR */}
                <aside className="
                    border-b border-[#42C5FF]/15
                    bg-[#081D38] p-3
                    md:border-b-0 md:border-r
                ">

                    {/* Dashboard brand */}
                    <div className="
                        mb-4 flex items-center gap-2
                        text-lg font-extrabold text-white
                    ">
                        <div className="
                            flex h-9 w-9 items-center
                            justify-center rounded-xl
                            bg-[#1768F5] text-white
                        ">
                            <House size={21} />
                        </div>

                        <span>
                            Fam<span className="text-[#42C5FF]">Pilot</span>
                        </span>
                    </div>

                    <p className="
                        mb-2 hidden text-[9px]
                        font-semibold tracking-widest
                        text-blue-300/60 md:block
                    ">
                        WORKSPACE
                    </p>

                    {/* Sidebar navigation */}
                    <nav className="
                        grid grid-cols-3 gap-2
                        md:flex md:flex-col
                    ">
                        {sidebarItems.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.label}
                                    className={`
                                        flex items-center gap-2
                                        rounded-lg px-2 py-2
                                        text-[10px] sm:text-xs
                                        ${index === 0
                                            ? "bg-[#1768F5] text-white"
                                            : "text-blue-100/75 hover:bg-[#12336B]"
                                        }
                                    `}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                </div>
                            );
                        })}
                    </nav>

                    <div className="
                        mt-4 hidden items-center gap-2
                        border-t border-[#42C5FF]/15
                        pt-3 text-xs text-blue-100/70 md:flex
                    ">
                        <Settings size={17} />
                        Settings
                    </div>
                </aside>

                {/* DASHBOARD MAIN CONTENT */}
                <div className="min-w-0 overflow-hidden p-3">

                    {/* Dashboard top navigation */}
                    <div className="
                        mb-3 flex items-center
                        justify-between gap-3
                    ">
                        <div className="
                            flex items-center gap-2
                            rounded-lg bg-[#12336B]/40
                            px-3 py-2 text-xs text-blue-100/70
                        ">
                            <Search size={15} />
                            <span>Search...</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <Bell size={17} className="text-blue-100/80" />
                            <Moon size={17} className="text-blue-100/80" />

                            <div className="
                                flex h-8 w-8 items-center
                                justify-center rounded-full
                                bg-[#1768F5] text-xs font-bold text-white
                            ">
                                P
                            </div>

                            <div className="hidden sm:block">
                                <p className="text-xs font-semibold text-white">
                                    Family Admin
                                </p>
                                <p className="text-[10px] text-blue-200/70">
                                    FamPilot Account
                                </p>
                            </div>

                            <ChevronDown size={14} className="text-blue-100" />
                        </div>
                    </div>

                    {/* Dashboard heading */}
                    <div className="mb-3">
                        <h2 className="text-lg font-bold text-white">
                            Family Overview
                        </h2>
                        <p className="text-xs text-blue-200/70">
                            Welcome to your family dashboard
                        </p>
                    </div>

                    {/* Summary cards */}
                    <div className="
                        mb-3 grid grid-cols-1
                        gap-2 sm:grid-cols-3
                    ">
                        <SummaryCard
                            icon={Wallet}
                            title="Family Balance"
                            amount="₹12,80,500"
                        />

                        <SummaryCard
                            icon={TrendingUp}
                            title="Monthly Expenses"
                            amount="₹68,420"
                        />

                        <SummaryCard
                            icon={PiggyBank}
                            title="Monthly Savings"
                            amount="₹25,000"
                        />
                    </div>

                    {/* Financial growth */}
                    <div className="mb-3">
                        <FinancialGrowthChart />
                    </div>

                    {/* Bottom dashboard cards */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                        {/* AI FAMILY ADVISOR */}
                        <div className="
                            relative overflow-hidden
                            rounded-2xl border border-[#42C5FF]/20
                            bg-gradient-to-br
                            from-[#12336B] to-[#07152F]
                            p-3
                        ">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2">
                                    <Sparkles size={17} className="text-[#42C5FF]" />
                                    <h3 className="text-sm font-bold text-white">
                                        AI Family Advisor
                                    </h3>
                                </div>

                                <p className="
                                    max-w-[180px] text-[11px]
                                    leading-5 text-blue-100/80
                                ">
                                    Get personalized insights for your
                                    family's finances and planning.
                                </p>

                                <button
                                    type="button"
                                    className="
                                        mt-2 inline-flex items-center
                                        gap-2 rounded-full
                                        bg-white px-4 py-2
                                        text-[10px] font-bold
                                        text-[#1768F5]
                                        transition hover:bg-[#42C5FF]
                                    "
                                >
                                    Ask FamPilot
                                    <ArrowRight size={13} />
                                </button>
                            </div>

                            {/* AI assistant visual */}
                            <div className="
                                absolute bottom-3 right-3
                                flex h-12 w-12 items-center
                                justify-center rounded-full
                                border border-[#42C5FF]/40
                                bg-[#1768F5]/20
                                shadow-[0_0_25px_rgba(66,197,255,0.25)]
                            ">
                                <Sparkles size={25} className="text-[#42C5FF]" />
                            </div>
                        </div>

                        {/* INVESTMENT CARD */}
                        <div className="
                            rounded-2xl border border-[#42C5FF]/20
                            bg-[#0B2442] p-3
                        ">
                            <div className="
                                mb-2 flex items-center
                                justify-between
                            ">
                                <div>
                                    <h3 className="text-sm font-bold text-white">
                                        Investments
                                    </h3>
                                    <p className="text-base font-extrabold text-white">
                                        ₹5,40,000
                                    </p>
                                </div>

                                <span className="
                                    rounded-full border border-[#42C5FF]/20
                                    px-2 py-1 text-[10px] text-blue-100
                                ">
                                    Month <ChevronDown size={10} className="inline" />
                                </span>
                            </div>

                            <div className="
                                flex h-12 items-end
                                justify-between gap-2
                            ">
                                {[20, 32, 42, 53, 68, 86].map((height, index) => (
                                    <div
                                        key={index}
                                        className="
                                            flex-1 rounded-t-md
                                            bg-gradient-to-t
                                            from-[#1768F5] to-[#42C5FF]
                                        "
                                        style={{ height: `${height}%` }}
                                    />
                                ))}
                            </div>

                            <div className="
                                mt-1 flex justify-between
                                text-[9px] text-blue-200/70
                            ">
                                {["Apr", "May", "Jun", "Jul", "Aug", "Sep"].map(
                                    (month) => <span key={month}>{month}</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================
// COMPLETE HERO SECTION
// ==========================================

function Home() {
    return (
        <main className="min-h-screen bg-white">

            <section
                id="home"
                className="
                    relative overflow-hidden
                    bg-gradient-to-br
                    from-white via-[#EAF7FF] to-[#FFFFFF]
                    px-5 py-4
                    sm:px-8 lg:px-10
                "
            >

                {/* Decorative background circles */}
                <div className="
                    pointer-events-none absolute
                    -left-32 top-0 h-96 w-96
                    rounded-full bg-[#42C5FF]/15 blur-3xl
                " />

                <div className="
                    pointer-events-none absolute
                    -right-32 top-20 h-96 w-96
                    rounded-full bg-[#1768F5]/10 blur-3xl
                " />

                {/* Hero content */}
                <div className="
                    relative mx-auto grid
                    max-w-[1536px] grid-cols-1
                    items-center gap-6
                    lg:min-h-[440px]
                    lg:grid-cols-[0.72fr_1.55fr]
                    lg:gap-7
                ">

                    {/* LEFT CONTENT */}
                    <div className="max-w-[460px]">

                        {/* AI powered badge */}
                        <div className="
                            inline-flex items-center gap-2
                            rounded-full border border-[#42C5FF]/40
                            bg-[#42C5FF]/15 px-4 py-2
                            text-xs font-bold tracking-wide
                            text-[#12336B]
                        ">
                            <Sparkles size={16} className="text-[#1768F5]" />
                            AI-POWERED FAMILY MANAGEMENT
                        </div>

                        {/* Main heading */}
                        <h1 className="
                            mt-5 text-4xl font-extrabold
                            leading-[1.08] tracking-tight
                            text-[#07152F]
                            sm:text-5xl xl:text-[54px]
                        ">
                            Your Family.
                            <span className="block">Your Future.</span>

                            <span className="
                                block bg-gradient-to-r
                                from-[#1768F5] to-[#42C5FF]
                                bg-clip-text text-transparent
                            ">
                                One Place.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="
                            mt-4 max-w-[430px]
                            text-[14px] leading-6
                            text-[#12336B]/80
                        ">
                            Manage your family's finances, expenses,
                            insurance, investments and household needs
                            through one secure and intelligent platform.
                        </p>

                        {/* CTA buttons */}
                        <div className="mt-5 flex flex-wrap gap-3">

                            <a
                                href="/register"
                                className="
                                    inline-flex items-center gap-2
                                    rounded-xl bg-[#1768F5]
                                    px-6 py-3 text-sm font-semibold
                                    text-white shadow-lg
                                    shadow-[#1768F5]/20
                                    transition hover:-translate-y-0.5
                                    hover:bg-[#12336B]
                                "
                            >
                                Get Started Free
                                <ArrowRight size={18} />
                            </a>

                            <a
                                href="#how-it-works"
                                className="
                                    inline-flex items-center gap-2
                                    rounded-xl border border-[#1768F5]
                                    bg-white/80 px-5 py-3
                                    text-sm font-semibold text-[#1768F5]
                                    transition hover:bg-[#EAF7FF]
                                "
                            >
                                <Play size={17} fill="currentColor" />
                                See How It Works
                            </a>

                        </div>
                    </div>

                    {/* RIGHT DASHBOARD */}
                    <div className="h-[440px] w-full min-w-0">
                        <FamPilotDashboard />
                    </div>

                </div>

                {/* EIGHT FEATURE BOXES */}
                <div className="
                    relative mx-auto mt-5
                    grid max-w-[1536px]
                    grid-cols-2 gap-3
                    sm:grid-cols-4
                    xl:grid-cols-8 xl:gap-4
                ">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="
                                    group flex min-h-[95px]
                                    flex-col items-center
                                    justify-center rounded-2xl
                                    border border-[#42C5FF]/50
                                    bg-white px-2 py-3
                                    text-center
                                    shadow-[0_4px_12px_rgba(7,21,47,0.04)]
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:border-[#1768F5]
                                    hover:shadow-[0_10px_24px_rgba(23,104,245,0.12)]
                                "
                            >
                                <div className="
                                    mb-2 flex h-10 w-10
                                    items-center justify-center
                                    rounded-xl
                                    bg-gradient-to-br
                                    from-[#EAF7FF] to-[#CDEEFF]
                                    text-[#1768F5]
                                    transition-all duration-300
                                    group-hover:from-[#1768F5]
                                    group-hover:to-[#12336B]
                                    group-hover:text-white
                                ">
                                    <Icon size={24} strokeWidth={2.5} />
                                </div>

                                <h3 className="
                                    text-xs font-extrabold
                                    leading-4 text-[#07152F]
                                    sm:text-sm
                                ">
                                    {feature.title}
                                    <span className="block">
                                        {feature.subtitle}
                                    </span>
                                </h3>
                            </div>
                        );
                    })}
                </div>

            </section>

            {/* REMAINING LANDING PAGE SECTIONS */}

            <ServicesSection />
            <HowItWorksSection />
            <AIAdvisorSection />
            <SecuritySection />
            <WhyFamPilotSection />
            <FinalCTASection />
            <Footer />

        </main>
    );
}

export default Home;

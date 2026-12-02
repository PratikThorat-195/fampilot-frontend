
import {
    Wallet,
    ChartNoAxesColumnIncreasing,
    ShieldCheck,
    House,
    Landmark,
    TrendingUp,
    Building2,
    Sparkles,
} from "lucide-react";

// All eight FamPilot platform features.
const features = [
    {
        title: "Finance",
        subtitle: "Management",
        icon: Wallet,
    },
    {
        title: "Expense",
        subtitle: "Management",
        icon: ChartNoAxesColumnIncreasing,
    },
    {
        title: "Insurance",
        subtitle: "Management",
        icon: ShieldCheck,
    },
    {
        title: "Home",
        subtitle: "Management",
        icon: House,
    },
    {
        title: "Banking",
        subtitle: "Management",
        icon: Landmark,
    },
    {
        title: "Investment",
        subtitle: "Management",
        icon: TrendingUp,
    },
    {
        title: "Property",
        subtitle: "Management",
        icon: Building2,
    },
    {
        title: "AI Family",
        subtitle: "Advisor",
        icon: Sparkles,
    },
];

function FeatureHighlights() {
    return (
        <section
            className="
                relative overflow-hidden
                bg-gradient-to-r
                from-[#FFFFFF]
                via-[#EAF7FF]
                to-[#FFFFFF]
                px-5 py-10
                sm:px-8 lg:px-10
            "
            aria-label="FamPilot platform features"
        >

            {/* Soft blue decorative background */}
            <div className="
                pointer-events-none absolute
                -left-20 -top-20
                h-48 w-48 rounded-full
                bg-[#42C5FF]/10 blur-3xl
            " />

            <div className="
                pointer-events-none absolute
                -bottom-20 -right-20
                h-48 w-48 rounded-full
                bg-[#1768F5]/10 blur-3xl
            " />

            {/* Feature cards container */}
            <div className="
                relative mx-auto
                grid max-w-[1536px]
                grid-cols-2 gap-4
                sm:grid-cols-4
                xl:grid-cols-8
                xl:gap-4
            ">

                {features.map((feature) => {

                    // Get the icon component for this feature.
                    const Icon = feature.icon;

                    return (
                        <div
                            key={feature.title}
                            className="
                                group flex min-h-[140px]
                                flex-col items-center
                                justify-center
                                rounded-2xl
                                border border-[#42C5FF]/50
                                bg-[#FFFFFF]
                                px-2 py-4
                                text-center
                                shadow-[0_4px_12px_rgba(7,21,47,0.04)]
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:border-[#1768F5]
                                hover:shadow-[0_10px_24px_rgba(23,104,245,0.12)]
                            "
                        >

                            {/* Feature icon background */}
                            <div className="
                                mb-3 flex h-14 w-14
                                items-center justify-center
                                rounded-2xl
                                bg-gradient-to-br
                                from-[#EAF7FF]
                                to-[#CDEEFF]
                                text-[#1768F5]
                                shadow-sm
                                transition-all duration-300
                                group-hover:from-[#1768F5]
                                group-hover:to-[#12336B]
                                group-hover:text-[#FFFFFF]
                            ">

                                <Icon
                                    size={32}
                                    strokeWidth={2.5}
                                    aria-hidden="true"
                                />

                            </div>

                            {/* Feature title */}
                            <h3 className="
                                text-sm font-extrabold
                                leading-5
                                text-[#07152F]
                                sm:text-base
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
    );
}

export default FeatureHighlights;

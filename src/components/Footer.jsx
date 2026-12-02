
import { Link } from "react-router-dom";

import {
    Mail,
    ArrowUp,
    Globe,
    MessageCircle,
} from "lucide-react";

// Footer navigation links.
const footerLinks = {
    Platform: [
        { label: "Home", href: "#home" },
        { label: "Our Services", href: "#services" },
        { label: "How It Works", href: "#how-it-works" },
    ],

    Services: [
        { label: "Finance Management", href: "#services" },
        { label: "Insurance Management", href: "#services" },
        { label: "AI Family Advisor", href: "#ai-advisor" },
    ],
};

function Footer() {
    return (

        <footer className="
            bg-[#07152F] px-5 pb-6 pt-14
            text-white sm:px-8 lg:px-12
        ">

            <div className="mx-auto max-w-7xl">

                {/* Main footer content */}
                <div className="
                    grid gap-10
                    border-b border-white/15
                    pb-10
                    md:grid-cols-2 lg:grid-cols-4
                ">

                    {/* Brand information */}
                    <div>

                        <Link
                            to="/"
                            className="text-2xl font-extrabold tracking-tight"
                        >
                            Fam
                            <span className="text-[#42C5FF]">
                                Pilot
                            </span>
                        </Link>

                        <p className="
                            mt-4 max-w-xs
                            text-sm leading-7
                            text-white/70
                        ">
                            One intelligent platform to organize your family's
                            finances, responsibilities and future plans.
                        </p>

                        <p className="
                            mt-4 text-xs font-semibold
                            text-[#42C5FF]
                        ">
                            Together for a Brighter Tomorrow.
                        </p>

                    </div>


                    {/* Dynamic footer navigation sections */}
                    {Object.entries(footerLinks).map(([heading, links]) => (

                        <div key={heading}>

                            <h3 className="
                                text-sm font-bold
                                text-white
                            ">
                                {heading}
                            </h3>

                            <ul className="mt-5 space-y-3">

                                {links.map((link) => (

                                    <li key={link.label}>

                                        <a
                                            href={link.href}
                                            className="
                                                text-sm text-white/65
                                                transition-colors duration-200
                                                hover:text-[#42C5FF]
                                            "
                                        >
                                            {link.label}
                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>

                    ))}


                    {/* Contact and social-style navigation icons */}
                    <div>

                        <h3 className="
                            text-sm font-bold
                            text-white
                        ">
                            Connect With Us
                        </h3>

                        <p className="
                            mt-5 max-w-xs
                            text-sm leading-6
                            text-white/65
                        ">
                            Have questions or suggestions?
                            We'd love to hear from you.
                        </p>

                        <div className="mt-6 flex items-center gap-3">

                            {/* Email contact */}
                            <a
                                href="mailto:support@fampilot.com"
                                aria-label="Email FamPilot"
                                className="
                                    inline-flex h-11 w-11
                                    items-center justify-center
                                    rounded-xl bg-[#12336B]
                                    text-white
                                    transition-all duration-200
                                    hover:bg-[#1768F5]
                                "
                            >
                                <Mail size={19} />
                            </a>

                            {/* Explore platform */}
                            <a
                                href="#services"
                                aria-label="Explore services"
                                className="
                                    inline-flex h-11 w-11
                                    items-center justify-center
                                    rounded-xl bg-[#12336B]
                                    text-white
                                    transition-all duration-200
                                    hover:bg-[#1768F5]
                                "
                            >
                                <Globe size={19} />
                            </a>

                            {/* How it works */}
                            <a
                                href="#how-it-works"
                                aria-label="How FamPilot works"
                                className="
                                    inline-flex h-11 w-11
                                    items-center justify-center
                                    rounded-xl bg-[#12336B]
                                    text-white
                                    transition-all duration-200
                                    hover:bg-[#1768F5]
                                "
                            >
                                <MessageCircle size={19} />
                            </a>

                        </div>

                    </div>

                </div>


                {/* Footer bottom section */}
                <div className="
                    flex flex-col items-center justify-between
                    gap-4 pt-6
                    text-center sm:flex-row sm:text-left
                ">

                    {/* Copyright information */}
                    <p className="text-xs text-white/50">
                        © {new Date().getFullYear()} FamPilot.
                        All rights reserved.
                    </p>

                    {/* Legal links and back-to-top button */}
                    <div className="
                        flex items-center gap-5
                        text-xs text-white/65
                    ">

                        <a
                            href="#privacy"
                            className="transition-colors hover:text-[#42C5FF]"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="#terms"
                            className="transition-colors hover:text-[#42C5FF]"
                        >
                            Terms of Use
                        </a>

                        <a
                            href="#home"
                            aria-label="Back to top"
                            className="
                                rounded-lg bg-[#12336B] p-2
                                transition-all duration-200
                                hover:bg-[#1768F5]
                            "
                        >
                            <ArrowUp size={15} />
                        </a>

                    </div>

                </div>

            </div>

        </footer>

    );
}

export default Footer;

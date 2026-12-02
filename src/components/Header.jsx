
import fampilotLogo from "../assets/fampilot-logo.png";
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="
            sticky top-0 z-50 w-full
            border-b border-[#07152F]/10
            bg-white/95 backdrop-blur-md
        ">

            {/* Main navigation container */}
            <div className="
                mx-auto flex h-[76px] max-w-[1440px]
                items-center justify-between
                px-5 sm:px-8 lg:px-12
            ">

                {/* FamPilot logo */}
                <a
                    href="#home"
                    className="flex shrink-0 items-center"
                    aria-label="FamPilot Home"
                >
                    <img
                        src={fampilotLogo}
                        alt="FamPilot"
                        className="h-14 w-auto object-contain"
                    />
                </a>

                {/* Desktop navigation links */}
                <nav className="hidden items-center gap-9 md:flex">

                    <a
                        href="#home"
                        className="
                            text-sm font-semibold text-[#1768F5]
                            transition-colors duration-200
                            hover:text-[#12336B]
                        "
                    >
                        Home
                    </a>

                    <a
                        href="#services"
                        className="
                            text-sm font-medium text-[#07152F]
                            transition-colors duration-200
                            hover:text-[#1768F5]
                        "
                    >
                        Services
                    </a>

                    <a
                        href="#why-fampilot"
                        className="
                            text-sm font-medium text-[#07152F]
                            transition-colors duration-200
                            hover:text-[#1768F5]
                        "
                    >
                        About
                    </a>

                    <a
                        href="#contact"
                        className="
                            text-sm font-medium text-[#07152F]
                            transition-colors duration-200
                            hover:text-[#1768F5]
                        "
                    >
                        Contact
                    </a>

                </nav>

                {/* Authentication actions */}
                <div className="flex items-center gap-3">

                    {/* Login button */}
                    <Link
                        to="/login"
                        className="
                            rounded-lg border border-[#1768F5]
                            px-5 py-2.5
                            text-sm font-semibold text-[#1768F5]
                            transition-all duration-200
                            hover:bg-[#1768F5] hover:text-white
                        "
                    >
                        Login
                    </Link>

                    {/* Registration button */}
                    <Link
                        to="/register"
                        className="
                            rounded-lg bg-[#1768F5]
                            px-5 py-2.5
                            text-sm font-semibold text-white
                            shadow-sm shadow-[#1768F5]/20
                            transition-all duration-200
                            hover:bg-[#12336B]
                            hover:shadow-md
                        "
                    >
                        Sign Up
                    </Link>

                </div>

            </div>

        </header>
    );
}

export default Header;

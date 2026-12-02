
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    ArrowRight,
    ShieldCheck,
    CheckCircle2,
    AlertCircle,
    LoaderCircle
} from 'lucide-react';

// Import our login API function.
import { loginUser } from '../services/authServices';

// Import FamPilot logo.
import fampilotLogo from '../assets/fampilot-logo.png';

function Login() {

    // Allows us to redirect the user after successful login.
    const navigate = useNavigate();

    // Stores the email entered by the user.
    const [email, setEmail] = useState('');

    // Stores the password entered by the user.
    const [password, setPassword] = useState('');

    // Controls whether the password is visible.
    const [showPassword, setShowPassword] = useState(false);

    // Controls the loading state of the login button.
    const [loading, setLoading] = useState(false);

    // Stores error messages returned by validation or the backend.
    const [error, setError] = useState('');

    // Handles the login form submission.
    const handleLogin = async (event) => {

        // Prevent the browser from refreshing the page.
        event.preventDefault();

        // Clear any previous error.
        setError('');

        // Basic frontend validation.
        if (!email.trim() || !password) {
            setError('Please enter your email and password.');
            return;
        }

        // Validate email format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            setError('Please enter a valid email address.');
            return;
        }

        try {

            // Show loading state while the backend processes login.
            setLoading(true);

            // Send credentials to our Spring Boot backend.
            const response = await loginUser({
                email: email.trim(),
                password: password
            });

            // Login was successful.
            // The browser retains the server-side session cookie.
            // Pass the returned profile information to the dashboard.
            navigate('/dashboard', {
                replace: true,
                state: {
                    user: response.data
                }
            });

        } catch (err) {

            // Read the error message returned by Spring Boot.
            const status = err.response?.status;
            const backendMessage = err.response?.data?.message;

            if (status === 401) {
                setError('Invalid email or password. Please try again.');
            } else if (status === 403) {
                setError('Your security verification failed. Please refresh and try again.');
            } else if (status === 400) {
                setError(backendMessage || 'Please check the information you entered.');
            } else if (status === 429) {
                setError('Too many attempts. Please try again later.');
            } else if (!err.response) {
                setError('Unable to connect to the server. Please try again.');
            } else {
                setError(backendMessage || 'Something went wrong. Please try again.');
            }

            // Log technical details for development debugging.
            console.error('Login error:', err);

        } finally {

            // Stop the loading indicator after the request completes.
            setLoading(false);
        }
    };

    return (

        <div className="min-h-[calc(100svh-88px)] bg-slate-50 flex items-center justify-center p-3 sm:p-4">

            <div className="w-full max-w-6xl min-h-[560px] lg:h-[calc(100svh-120px)] lg:min-h-[600px] bg-white rounded-3xl shadow-xl shadow-slate-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-2">

                {/* LEFT SIDE: FamPilot branding and introduction */}

                <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-12 text-white">

                    {/* Decorative background circles */}
                    <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -top-20 -right-12 h-72 w-72 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

                    {/* Logo and brand name */}
                    <div className="relative z-10 flex items-center gap-3">
                        <img
                            src={fampilotLogo}
                            alt="FamPilot logo"
                            className="h-12 w-12 rounded-xl object-contain bg-white p-1"
                        />

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                FamPilot
                            </h1>
                            <p className="text-xs tracking-widest text-blue-200">
                                YOUR FAMILY, IN CONTROL
                            </p>
                        </div>
                    </div>

                    {/* Main branding message */}
                    <div className="relative z-10 max-w-md">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
                            <ShieldCheck size={16} />
                            One place for everything that matters
                        </div>

                        <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                            Take control of your family's
                            <span className="block text-blue-300">
                                tomorrow.
                            </span>
                        </h2>

                        <p className="mt-6 text-base leading-8 text-slate-300">
                            Organize your finances, manage your household,
                            protect your assets and plan your family's future
                            with one intelligent platform.
                        </p>

                        {/* Platform highlights */}
                        <div className="mt-10 space-y-5">

                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="text-blue-300" size={20} />
                                <span className="text-sm text-slate-200">
                                    Manage your family finances
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="text-blue-300" size={20} />
                                <span className="text-sm text-slate-200">
                                    Keep track of expenses and investments
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="text-blue-300" size={20} />
                                <span className="text-sm text-slate-200">
                                    Secure your family's important information
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* Footer */}
                    <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
                        <span>© 2026 FamPilot. All rights reserved.</span>
                        <span>Built for a better tomorrow.</span>
                    </div>

                </div>


                {/* RIGHT SIDE: Login form */}

                <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

                    <div className="w-full max-w-md">

                        {/* Mobile logo */}
                        <div className="mb-10 flex items-center gap-3 lg:hidden">
                            <img
                                src={fampilotLogo}
                                alt="FamPilot logo"
                                className="h-11 w-11 rounded-xl object-contain"
                            />

                            <span className="text-2xl font-bold text-slate-900">
                                FamPilot
                            </span>
                        </div>

                        {/* Login heading */}
                        <div className="mb-9">

                            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
                                Welcome back
                            </p>

                            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                                Sign in to your account
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Enter your credentials to access your FamPilot
                                workspace.
                            </p>

                        </div>


                        {/* Error message */}
                        {error && (
                            <div
                                role="alert"
                                className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                            >
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0"
                                />

                                <p>{error}</p>
                            </div>
                        )}


                        {/* Login form */}
                        <form onSubmit={handleLogin} className="space-y-6">

                            {/* Email field */}
                            <div>

                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email address
                                </label>

                                <div className="relative">

                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        autoComplete="username"
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-60"
                                    />

                                </div>

                            </div>


                            {/* Password field */}
                            <div>

                                <div className="mb-2 flex items-center justify-between">

                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>

                                    {/* Forgot password will be implemented later. */}
                                    <span className="text-xs font-medium text-slate-400">
                                        Forgot password?
                                    </span>

                                </div>

                                <div className="relative">

                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        autoComplete="current-password"
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-60"
                                    />

                                    {/* Show/hide password button */}
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        disabled={loading}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>

                                </div>

                            </div>


                            {/* Login button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                            >

                                {loading ? (
                                    <>
                                        <LoaderCircle size={19} className="animate-spin" />
                                        Signing you in...
                                    </>
                                ) : (
                                    <>
                                        Sign in to FamPilot
                                        <ArrowRight size={18} />
                                    </>
                                )}

                            </button>

                        </form>


                        {/* Registration link */}
                        <div className="mt-8 text-center">

                            <p className="text-sm text-slate-500">
                                Don't have an account?{' '}

                                <Link
                                    to="/register"
                                    className="font-semibold text-blue-600 transition hover:text-blue-800"
                                >
                                    Create an account
                                </Link>
                            </p>

                        </div>


                        {/* Security message */}
                        <div className="mt-10 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400">
                            <ShieldCheck size={16} className="text-emerald-600" />
                            Your account is protected with secure authentication.
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;

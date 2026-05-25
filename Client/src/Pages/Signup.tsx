import { Mail, Lock, Eye, EyeOff, User, Sparkles } from 'lucide-react';
import { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="min-h-screen bg-[#02040a] text-white flex flex-col font-sans selection:bg-purple-500/30 overflow-x-hidden">

            {/* Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-15%] w-[60%] h-[60%] bg-purple-900/20 blur-[140px] rounded-full opacity-50" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/15 blur-[120px] rounded-full opacity-40" />
            </div>

            {/* Navbar */}
            <nav className="relative z-20 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
                <div className="flex items-center space-x-2">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                    <span className="text-xl font-bold tracking-tight">NoteAI</span>
                </div>
                <div className="text-sm">
                    <span className="text-gray-400">Already have an account? </span>
                    <Link
                        to="/"
                        className="text-white font-medium hover:underline transition-all"
                    >
                        Sign In
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className="grow flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-120 bg-[#0d101c]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-10 shadow-2xl">

                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold mb-3 tracking-tight">Create your account</h1>
                        <p className="text-gray-400 text-sm">Experience the future of intelligent note-taking.</p>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>

                        {/* Full Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-4 w-4 text-gray-500" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="block w-full pl-11 pr-4 py-3 bg-[#0d101c] border border-gray-800/50 rounded-xl focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-gray-600 text-[15px]"
                                />
                            </div>
                        </div>

                        {/* Email Address */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-gray-500" />
                                </div>
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="block w-full pl-11 pr-4 py-3 bg-[#0d101c] border border-gray-800/50 rounded-xl focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-gray-600 text-[15px]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">
                                Password
                            </label>

                            <div className="relative">

                                {/* Lock Icon */}
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-gray-500" />
                                </div>

                                {/* Input */}
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    className="block w-full pl-11 pr-12 py-3 bg-[#0d101c] border border-gray-800/50 rounded-xl focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-gray-600 text-[15px]"
                                />

                                {/* Eye Toggle */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4 text-gray-500 hover:text-gray-300 transition-colors" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-gray-500 hover:text-gray-300 transition-colors" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start space-x-3 pt-1">
                            <input
                                type="checkbox"
                                id="terms"
                                className="mt-1 w-4 h-4 rounded border-gray-800 bg-[#0d101c] text-purple-600 focus:ring-purple-500/50 transition-all cursor-pointer"
                            />
                            <label htmlFor="terms" className="text-[13px] text-gray-400 leading-tight cursor-pointer">
                                I agree to the <span className="text-gray-300 hover:underline">Terms of Service</span> and <span className="text-gray-300 hover:underline">Privacy Policy</span>.
                            </label>
                        </div>

                        {/* Sign Up Button */}
                        <button className="w-full py-3.5 px-4 bg-linear-to-r from-[#9461fd] to-[#7042f8] hover:opacity-90 rounded-xl font-semibold text-[16px] transition-all shadow-xl shadow-purple-500/20 active:scale-[0.98] mt-4">
                            Sign Up
                        </button>



                    </form>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-10 text-center">
                <p className="text-[11px] text-gray-500 uppercase tracking-widest font-medium opacity-60">
                    © 2024 NoteAI Inc. All rights reserved. Built with precision for digital minds.
                </p>
            </footer>
        </div>
    );
};

export default SignUp;
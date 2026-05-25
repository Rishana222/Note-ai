import { Mail, Lock, Eye, Sparkles } from 'lucide-react';
import { Link } from "react-router-dom";
import { useState } from "react";
import { EyeOff } from "lucide-react";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen bg-[#02040a] text-white flex flex-col items-center justify-center p-4 font-sans selection:bg-purple-500/30">
            {/* Background Decorative Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
            </div>

            {/* Header Section */}
            <div className="flex flex-col items-center mb-8 relative z-10">
                <div className="w-12 h-12 bg-linear-to-br from-purple-400 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/20">
                    <Sparkles className="text-white w-6 h-6" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight mb-2">NoteAI</h1>
                <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
                <p className="text-gray-400 text-sm">Intelligent thinking starts here.</p>
            </div>

            {/* Login Card */}
            <div className="w-full max-w-md bg-[#0d101c] border border-white/5 rounded-2xl p-8 shadow-2xl relative z-10">
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-4 w-4 text-gray-500" />
                            </div>
                            <input
                                type="email"
                                placeholder="name@company.com"
                                className="block w-full pl-10 pr-3 py-2.5 bg-[#0d101c] border border-gray-800 rounded-lg focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-gray-600 text-sm"
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    {/* Password Field */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">
                                Password
                            </label>

                            <button
                                type="button"
                                className="text-xs text-gray-400 hover:text-white transition-colors"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <div className="relative">

                            {/* Lock Icon */}
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-4 w-4 text-gray-500" />
                            </div>

                            {/* Input */}
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                className="block w-full pl-10 pr-10 py-2.5 bg-[#0d101c] border border-gray-800 rounded-lg focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-gray-600 text-sm"
                            />

                            {/* Eye Toggle */}
                            <div
                                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-500 hover:text-gray-300 transition-colors" />
                                ) : (
                                    <Eye className="h-4 w-4 text-gray-500 hover:text-gray-300 transition-colors" />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="remember"
                            className="w-4 h-4 rounded border-gray-800 bg-[#0d101c] text-purple-600 focus:ring-purple-500/50"
                        />
                        <label htmlFor="remember" className="text-xs text-gray-400 cursor-pointer">
                            Remember for 30 days
                        </label>
                    </div>

                    {/* Sign In Button */}
                    <button className="w-full py-3 px-4 bg-linear-to-r from-[#9461fd] to-[#7042f8] hover:opacity-90 rounded-lg font-semibold text-sm transition-all shadow-lg shadow-purple-500/20 active:scale-[0.98]">
                        Sign in to NoteAI
                    </button>



                    {/* Social Buttons */}

                </form>
            </div>

            {/* Footer text */}
            <p className="mt-8 text-sm text-gray-500 relative z-10">
                Don't have an account?   <Link
                    to="/signup"
                    className="text-white font-semibold hover:underline"
                >
                    Create a workspace
                </Link>
            </p>

            {/* System Status Badge */}

        </div>
    );
};

export default Login;
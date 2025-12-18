import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Heart, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
            {/* Navbar */}
            <nav className="p-6 flex justify-between items-center backdrop-blur-md bg-white/5 fixed w-full z-50">
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-pink-500">
                    Serenity AI
                </div>
                <div className="space-x-6">
                    <Link to="/register" className="text-slate-300 hover:text-white transition">
                        Register
                    </Link>
                    <Link to="/login" className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 transition backdrop-blur-sm border border-white/10">
                        Login
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="container mx-auto px-6 pt-32 pb-20 flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Mental Health Care <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-500">
                            Reimagined with AI
                        </span>
                    </h1>
                    <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                        Experience the future of healthcare with secure Face Authentication,
                        Real-time Emotion Detection, and personalized AI support.
                    </p>

                    <Link to="/login">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-purple-500/30 flex items-center gap-2 mx-auto"
                        >
                            Get Started <ArrowRight size={20} />
                        </motion.button>
                    </Link>
                </motion.div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-8 mt-24 w-full max-w-5xl">
                    <FeatureCard
                        icon={<Shield className="text-blue-400" size={40} />}
                        title="Secure Face Auth"
                        desc="Login instantly and securely with advanced biometric facial recognition."
                    />
                    <FeatureCard
                        icon={<Heart className="text-pink-400" size={40} />}
                        title="Emotion Analysis"
                        desc="Real-time mood tracking to understand your mental well-being better."
                    />
                    <FeatureCard
                        icon={<Activity className="text-green-400" size={40} />}
                        title="AI Recommendations"
                        desc="Personalized activities and therapy suggestions based on your state."
                    />
                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-600/20 blur-[120px]" />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/20 transition"
    >
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate-400">{desc}</p>
    </motion.div>
);

export default LandingPage;

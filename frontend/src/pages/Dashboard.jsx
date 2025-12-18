import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity, Calendar, MessageSquare, LogOut, Sun, Moon,
    Coffee, ShoppingCart, Pill, X, CheckCircle, MessageCircle, Send
} from 'lucide-react';
import HealthScanner from '../components/HealthScanner';
import MealTracker from '../components/MealTracker';
import PharmacyModal from '../components/PharmacyModal';
import CalendarView from '../components/CalendarView';

const Dashboard = () => {
    const navigate = useNavigate();

    // State Definitions
    const [user, setUser] = useState({ name: 'User', emotion: 'Neutral' });
    const [emotionHistory, setEmotionHistory] = useState([]);
    const [showSessionModal, setShowSessionModal] = useState(false);
    const [sessionType, setSessionType] = useState(null);
    const [showBookingSuccess, setShowBookingSuccess] = useState(false);
    const [showHealthScanner, setShowHealthScanner] = useState(false);
    const [healthScanResult, setHealthScanResult] = useState(null);
    const [showPharmacy, setShowPharmacy] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([
        { role: 'bot', text: "Hi! I'm your Wellness Assistant. How are you feeling today?" }
    ]);
    const [chatInput, setChatInput] = useState("");

    useEffect(() => {
        const name = localStorage.getItem('userName') || 'User';
        const emotion = localStorage.getItem('userEmotion') || 'Neutral';
        const history = JSON.parse(localStorage.getItem('emotionHistory') || '[]');

        setUser({ name, emotion });
        setEmotionHistory(history);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmotion');
        navigate('/');
    };

    const handleScanComplete = (result) => {
        setHealthScanResult(result);
    };

    const getRecommendation = (emotion) => {
        switch (emotion) {
            case 'Happy':
                return {
                    title: 'Share Your Joy',
                    desc: 'Happiness multiplies when shared. Call a friend or write down three things you are grateful for right now.',
                    duration: '5-10 mins',
                    why: 'Expressing gratitude reinforces positive neural pathways.',
                    icon: <Sun className="text-yellow-300" />
                };
            case 'Calm':
                return {
                    title: 'Deepen Your Focus',
                    desc: 'Your mind is clear and ready. It\'s the perfect time to read that book or learn a new skill you\'ve been putting off.',
                    duration: '15-30 mins',
                    why: 'A calm mind absorbs information more effectively.',
                    icon: <Moon className="text-blue-300" />
                };
            case 'Stressed':
                return {
                    title: 'Box Breathing Reset',
                    desc: 'You are carrying a lot right now. Let\'s pause. Inhale for 4, hold for 4, exhale for 4, hold for 4.',
                    duration: '5 mins',
                    why: 'This technique activates the parasympathetic nervous system to lower cortisol.',
                    icon: <Activity className="text-red-300" />
                };
            case 'Sad':
                return {
                    title: 'Gentle Movement',
                    desc: 'It\'s okay to feel this way. Try a short, slow walk outside or some gentle stretching to reconnect with your body.',
                    duration: '10 mins',
                    why: 'Movement releases endorphins which act as natural painkillers for emotional pain.',
                    icon: <Activity className="text-blue-300" />
                };
            case 'Fear':
            case 'Anxious':
                return {
                    title: 'Grounding Exercise',
                    desc: 'Focus on the present. Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.',
                    duration: '2-3 mins',
                    why: 'Grounding pulls your brain out of the "fight or flight" loop.',
                    icon: <Activity className="text-purple-300" />
                };
            default:
                return {
                    title: 'Morning Mindfulness',
                    desc: 'Start your day with intention. Sit quietly for a few minutes and visualize how you want your day to go.',
                    duration: '10 mins',
                    why: 'Visualization prepares your brain to handle the day\'s challenges.',
                    icon: <Sun className="text-orange-300" />
                };
        }
    };

    const getDSSInsights = (emotion) => {
        switch (emotion) {
            case 'Happy':
                return {
                    analysis: "Your endorphin and dopamine levels appear optimal. This positive state boosts immunity and creativity.",
                    remedy: { title: "Vitamin C & Hydration", desc: "Maintain this energy with fresh citrus fruits and plenty of water.", icon: <Coffee className="text-orange-500" /> },
                    supplement: { title: "Omega-3", desc: "Supports cognitive function to channel your energy effectively." }
                };
            case 'Calm':
                return {
                    analysis: "Your parasympathetic nervous system is dominant, indicating a state of relaxation and balance.",
                    remedy: { title: "Green Tea", desc: "Contains L-theanine to maintain alert relaxation without jitters.", icon: <Coffee className="text-green-500" /> },
                    supplement: { title: "Magnesium", desc: "Supports muscle relaxation and sustained calmness." }
                };
            case 'Stressed':
                return {
                    analysis: "Elevated cortisol levels detected. This may lead to fatigue if not managed.",
                    remedy: { title: "Chamomile Tea", desc: "Natural sedative properties to lower cortisol and induce calm.", icon: <Coffee className="text-yellow-500" /> },
                    supplement: { title: "Ashwagandha", desc: "An adaptogen that helps the body manage stress." }
                };
            case 'Sad':
            case 'Fear':
                return {
                    analysis: "Serotonin levels might be low. Gentle mood-lifting interventions are recommended.",
                    remedy: { title: "Dark Chocolate", desc: "Contains compounds that can boost mood and brain health.", icon: <Coffee className="text-amber-700" /> },
                    supplement: { title: "Vitamin D", desc: "Essential for mood regulation, especially if indoors often." }
                };
            default: // Neutral
                return {
                    analysis: "You are in a stable baseline state. Good foundation for productivity.",
                    remedy: { title: "Balanced Meal", desc: "Focus on complex carbs and lean protein for sustained energy.", icon: <Coffee className="text-blue-500" /> },
                    supplement: { title: "Multivitamin", desc: "Cover your nutritional bases to maintain stability." }
                };
        }
    };

    const recommendation = getRecommendation(user.emotion);
    const dss = getDSSInsights(user.emotion);

    const startSession = () => {
        setSessionType(recommendation);
        setShowSessionModal(true);
    };

    const handleBook = () => {
        setShowBookingSuccess(true);
        setTimeout(() => setShowBookingSuccess(false), 3000);
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        const userMsg = { role: 'user', text: chatInput };
        setChatMessages(prev => [...prev, userMsg]);
        setChatInput("");

        // Simple Bot Logic
        setTimeout(() => {
            let botResponse = "I'm here to listen.";
            const lowerInput = chatInput.toLowerCase();

            if (lowerInput.includes('analysis') || lowerInput.includes('report')) {
                botResponse = dss.analysis;
            } else if (lowerInput.includes('recommend') || lowerInput.includes('tip')) {
                botResponse = `I suggest trying ${dss.remedy.title}. ${dss.remedy.desc}`;
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = `Hello ${user.name}! I see you're feeling ${user.emotion} today.`;
            } else if (lowerInput.includes('sad') || lowerInput.includes('depressed')) {
                botResponse = "I'm sorry you're feeling down. Try to get some sunlight or talk to a friend. Small steps matter.";
            } else if (lowerInput.includes('stress') || lowerInput.includes('anxious') || lowerInput.includes('anxiety')) {
                botResponse = "Let's try a grounding exercise. Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.";
            } else if (lowerInput.includes('angry') || lowerInput.includes('mad')) {
                botResponse = "It's okay to feel angry. Try taking 10 deep breaths or going for a brisk walk to release the energy.";
            } else if (lowerInput.includes('sleep') || lowerInput.includes('insomnia')) {
                botResponse = "For better sleep, try to avoid screens 1 hour before bed and keep your room cool and dark.";
            } else if (lowerInput.includes('diet') || lowerInput.includes('food') || lowerInput.includes('eat')) {
                botResponse = "A balanced diet with plenty of vegetables, whole grains, and lean protein supports mental health. Hydration is key too!";
            } else if (lowerInput.includes('exercise') || lowerInput.includes('workout')) {
                botResponse = "Movement boosts mood! Try a 20-minute walk, some yoga, or a quick dance session to your favorite song.";
            } else {
                botResponse = "That's interesting. You can ask me about 'sleep', 'diet', 'exercise', or your 'analysis'.";
            }

            setChatMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
        }, 1000);
    };

    // Map emotions to height percentage for chart
    const emotionToHeight = (emotion) => {
        switch (emotion) {
            case 'Happy': return 80;
            case 'Calm': return 60;
            case 'Neutral': return 40;
            case 'Stressed': return 20;
            default: return 40;
        }
    };

    // Prepare chart data (pad with empty days if history is short)
    const chartData = [...Array(7)].map((_, i) => {
        const historyIndex = emotionHistory.length - 7 + i;
        if (historyIndex >= 0 && emotionHistory[historyIndex]) {
            return {
                day: emotionHistory[historyIndex].day,
                height: emotionToHeight(emotionHistory[historyIndex].emotion),
                emotion: emotionHistory[historyIndex].emotion
            };
        }
        return { day: '-', height: 10, emotion: 'None' };
    });

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative">
            {/* Sidebar (Simplified) */}
            <aside className="fixed left-0 top-0 h-full w-20 bg-white border-r border-slate-200 flex flex-col items-center py-8 space-y-8 z-20 justify-between">
                <div className="flex flex-col items-center space-y-8">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">S</div>
                    <nav className="flex flex-col gap-6 text-slate-400">
                        <div className="relative group cursor-pointer">
                            <Activity className="text-blue-600" />
                            <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Overview</span>
                        </div>
                        <div className="relative group cursor-pointer" onClick={() => setShowCalendar(true)}>
                            <Calendar className="hover:text-blue-600 transition" />
                            <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Calendar</span>
                        </div>
                        <div className="relative group cursor-pointer" onClick={() => setIsChatOpen(true)}>
                            <MessageSquare className="hover:text-blue-600 transition" />
                            <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Messages</span>
                        </div>
                    </nav>
                </div>
                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition">
                    <LogOut />
                </button>
            </aside>

            {/* Main Content */}
            <main className="pl-20 p-8 max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Good Morning, {user.name}</h1>
                        <p className="text-slate-500">Here's your mental wellness overview.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowHealthScanner(true)}
                            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition flex items-center gap-2"
                        >
                            <Activity size={18} /> Health Scan
                        </button>
                        <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" />
                        </div>
                    </div>
                </header>

                {/* Emotional State Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-xl font-bold">Emotional State</h2>
                                <p className="text-slate-500 text-sm">Weekly Overview</p>
                            </div>
                            <span className="px-4 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">{user.emotion}</span>
                        </div>
                        <div className="mb-4 text-xs text-slate-400">
                            Total Scans: {emotionHistory.length}
                        </div>

                        <div className="flex items-end gap-4 h-48 mt-8">
                            {chartData.map((data, i) => (
                                <div key={i} className="flex-1 flex flex-col justify-end items-center gap-2 group">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${data.height}%` }}
                                        transition={{ delay: i * 0.1, duration: 0.5 }}
                                        className={`w-full rounded-t-xl transition-colors relative overflow-hidden ${data.emotion === 'None' ? 'bg-slate-100' : 'bg-blue-100 group-hover:bg-blue-500'}`}
                                    >
                                        {data.emotion !== 'None' && <div className="absolute bottom-0 left-0 w-full bg-blue-500/20 h-full"></div>}
                                    </motion.div>
                                    <span className="text-xs text-slate-400 font-medium">{data.day}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-lg shadow-blue-500/20 relative overflow-hidden flex flex-col justify-between"
                    >
                        <div className="relative z-10">
                            <h2 className="text-xl font-bold mb-4">Daily Recommendation</h2>
                            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm mb-4">
                                <div className="flex items-center gap-3 mb-2">
                                    {recommendation.icon}
                                    <span className="font-bold text-lg">{recommendation.title}</span>
                                </div>
                                <p className="text-blue-100 text-sm mb-3 leading-relaxed">{recommendation.desc}</p>
                                <div className="flex items-center gap-2 text-xs font-medium bg-white/20 w-fit px-2 py-1 rounded-lg">
                                    <Calendar size={12} /> {recommendation.duration}
                                </div>
                            </div>

                            <div className="bg-blue-800/30 p-3 rounded-xl backdrop-blur-sm mb-6 border border-blue-500/30">
                                <p className="text-xs text-blue-100 italic">
                                    <span className="font-bold not-italic">Why:</span> {recommendation.why}
                                </p>
                            </div>

                            <button
                                onClick={startSession}
                                className="w-full py-3 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition shadow-lg"
                            >
                                Start Session
                            </button>
                        </div>
                        {/* Decorative background circles */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl"></div>
                    </motion.div>
                </div>

                {/* Physical Health Alert (Conditional) */}
                {healthScanResult && healthScanResult.status !== 'Healthy' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 p-6 rounded-3xl shadow-sm border border-red-100 mb-8"
                    >
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-700">
                            <Activity className="text-red-600" /> Physical Health Alert
                        </h2>
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1">
                                <h3 className="font-bold text-red-800 mb-2 text-lg">{healthScanResult.status}</h3>
                                <p className="text-red-700 mb-4">{healthScanResult.advice}</p>
                                <div className="flex flex-wrap gap-2">
                                    {healthScanResult.symptoms.map(s => (
                                        <span key={s} className="px-3 py-1 bg-white border border-red-200 rounded-full text-xs font-bold text-red-600">{s}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex-1 bg-white p-4 rounded-xl border border-red-100 flex flex-col justify-between">
                                <div>
                                    <h4 className="font-bold text-slate-700 mb-2 text-sm">Recommended Action</h4>
                                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1 mb-4">
                                        {healthScanResult.medicines.map(m => <li key={m}>Consider: <strong>{m}</strong></li>)}
                                        {healthScanResult.homeRemedies.map(r => <li key={r}>Try: {r}</li>)}
                                    </ul>
                                </div>
                                <button
                                    onClick={() => setShowPharmacy(true)}
                                    className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 transition flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart size={16} /> Order Medicines
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* DSS & Remedies Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
                    >
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Activity className="text-blue-600" /> Wellness Analysis (DSS)
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            {dss.analysis}
                        </p>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <h4 className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wide">System Recommendation</h4>
                            <p className="text-slate-600 text-sm">Based on your {user.emotion} state, we suggest focusing on <strong>{dss.remedy.title}</strong>.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
                    >
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Pill className="text-purple-600" /> Recommended Support
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-orange-50 border border-orange-100">
                                <div className="p-3 bg-white rounded-full shadow-sm">
                                    {dss.remedy.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{dss.remedy.title}</h3>
                                    <p className="text-sm text-slate-600">{dss.remedy.desc}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                                <div className="p-3 bg-white rounded-full shadow-sm">
                                    <Pill className="text-blue-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{dss.supplement.title}</h3>
                                    <p className="text-sm text-slate-600">{dss.supplement.desc}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="h-full"
                    >
                        <MealTracker onOpenCalendar={() => setShowCalendar(true)} />
                    </motion.div>
                </div>

                {/* Recent Activity / Doctors */}
                <h3 className="text-xl font-bold mb-6">Recommended Specialists</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-full bg-slate-100 mb-4 mx-auto overflow-hidden">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="doc" />
                            </div>
                            <h4 className="font-bold text-center">Dr. Sarah Smith</h4>
                            <p className="text-xs text-center text-slate-500 mb-4">Clinical Psychologist</p>
                            <button
                                onClick={handleBook}
                                className="w-full py-2 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 hover:border-blue-300 hover:text-blue-600 transition"
                            >
                                Book
                            </button>
                        </motion.div>
                    ))}
                </div>
            </main>

            {/* Session Modal */}
            <AnimatePresence>
                {showSessionModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                            onClick={() => setShowSessionModal(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-3xl p-8 w-full max-w-md relative z-10 shadow-2xl"
                        >
                            <button
                                onClick={() => setShowSessionModal(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                            >
                                <X />
                            </button>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                    <Sun size={32} />
                                </div>
                                <h2 className="text-2xl font-bold mb-2">{sessionType?.title}</h2>
                                <p className="text-slate-500 mb-8">{sessionType?.desc}</p>

                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 10 }}
                                        className="h-full bg-blue-500"
                                    />
                                </div>
                                <p className="text-sm text-slate-400">Session in progress...</p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Booking Success Toast */}
            <AnimatePresence>
                {showBookingSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50"
                    >
                        <CheckCircle className="text-green-400" />
                        <div>
                            <p className="font-bold">Booking Confirmed</p>
                            <p className="text-xs text-slate-400">Appointment details sent to email.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Health Scanner Modal */}
            <HealthScanner
                isOpen={showHealthScanner}
                onClose={() => setShowHealthScanner(false)}
                emotion={user.emotion}
                onScanComplete={handleScanComplete}
            />

            {/* Pharmacy Modal */}
            <PharmacyModal
                isOpen={showPharmacy}
                onClose={() => setShowPharmacy(false)}
                recommendedMedicines={healthScanResult?.medicines}
            />

            {/* Calendar Modal */}
            <CalendarView
                isOpen={showCalendar}
                onClose={() => setShowCalendar(false)}
            />

            {/* Chatbot Widget */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-24 right-8 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-40 flex flex-col"
                        style={{ height: '400px' }}
                    >
                        <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <MessageCircle size={20} />
                                <span className="font-bold">Wellness Assistant</span>
                            </div>
                            <button onClick={() => setIsChatOpen(false)} className="hover:bg-blue-700 p-1 rounded">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-3">
                            {chatMessages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                            <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-3 py-2 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button type="submit" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:bg-blue-700 transition"
            >
                {isChatOpen ? <X /> : <MessageCircle />}
            </motion.button>
        </div>
    );
};

export default Dashboard;

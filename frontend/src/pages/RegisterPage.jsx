import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { Camera, CheckCircle, UserPlus, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
    const webcamRef = useRef(null);
    const [isScanning, setIsScanning] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, scanning, success, error
    const [name, setName] = useState('');
    const navigate = useNavigate();

    const capture = useCallback(async () => {
        if (!name.trim()) {
            alert("Please enter your name first");
            return;
        }

        setIsScanning(true);
        setStatus('scanning');

        const imageSrc = webcamRef.current.getScreenshot();

        try {
            // Convert base64 to blob
            const blob = await fetch(imageSrc).then(res => res.blob());
            const formData = new FormData();
            formData.append('file', blob, 'face.jpg');
            formData.append('name', name);

            // Send to backend
            const response = await fetch('http://localhost:8000/auth/register', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (data.status === 'success') {
                setStatus('success');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setStatus('error');
                // FastAPI returns errors in 'detail', custom responses in 'message'
                const errorMessage = data.detail || data.message || "Registration failed";
                alert(errorMessage);
                setIsScanning(false);
            }
        } catch (error) {
            console.error("Registration error:", error);
            setStatus('error');
            setIsScanning(false);
        }
    }, [webcamRef, navigate, name]);

    return (
        <div className="min-h-screen bg-slate-900 text-white flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-900 to-slate-900 items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2573&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="z-10 text-center">
                    <h2 className="text-4xl font-bold mb-4">Join Serenity AI</h2>
                    <p className="text-xl text-purple-200">Start your journey to mental wellness today.</p>
                </div>
            </div>

            {/* Right Side - Camera */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-950">
                <div className="w-full max-w-md space-y-8">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                            <ArrowLeft size={20} /> Back
                        </Link>
                    </div>

                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Register Face</h1>
                        <p className="text-slate-400 mt-2">Enter your name and scan your face</p>
                    </div>

                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>

                    <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl">
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            className="w-full h-full object-cover"
                        />

                        {/* Scanning Overlay */}
                        {status === 'scanning' && (
                            <motion.div
                                initial={{ top: 0 }}
                                animate={{ top: "100%" }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                className="absolute left-0 w-full h-1 bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.8)]"
                            />
                        )}

                        {/* Status Overlays */}
                        {status === 'success' && (
                            <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center backdrop-blur-sm">
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-green-400">
                                    <CheckCircle size={64} />
                                    <p className="font-bold mt-2">Registered!</p>
                                </motion.div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={capture}
                            disabled={status === 'scanning' || status === 'success'}
                            className={`
                px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all
                ${status === 'idle' ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
              `}
                        >
                            {status === 'scanning' ? (
                                <><Loader2 className="animate-spin" /> Registering...</>
                            ) : (
                                <><UserPlus /> Register Face</>
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-slate-500">Already have an account? <Link to="/login" className="text-purple-400 hover:text-purple-300">Login here</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;

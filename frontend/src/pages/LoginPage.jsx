import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { Camera, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
    const webcamRef = useRef(null);
    const [isScanning, setIsScanning] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, scanning, success, error
    const navigate = useNavigate();

    const capture = useCallback(async () => {
        setIsScanning(true);
        setStatus('scanning');

        const imageSrc = webcamRef.current.getScreenshot();

        try {
            // Convert base64 to blob
            const blob = await fetch(imageSrc).then(res => res.blob());
            const formData = new FormData();
            formData.append('file', blob, 'face.jpg');

            // Send to backend
            const response = await fetch('http://localhost:8000/auth/login', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (data.status === 'success') {
                setStatus('success');
                // Store emotion and user name in local storage for Dashboard to read
                localStorage.setItem('userEmotion', data.emotion);
                localStorage.setItem('userName', data.user);

                // Update history
                let history = [];
                try {
                    const storedHistory = localStorage.getItem('emotionHistory');
                    if (storedHistory) {
                        history = JSON.parse(storedHistory);
                        if (!Array.isArray(history)) history = [];
                    }
                } catch (e) {
                    console.error("Failed to parse emotion history:", e);
                    history = [];
                }

                const newEntry = {
                    date: new Date().toISOString(),
                    emotion: data.emotion,
                    day: new Date().toLocaleDateString('en-US', { weekday: 'short' })
                };
                // Keep only last 7 entries
                const updatedHistory = [...history, newEntry].slice(-7);
                localStorage.setItem('emotionHistory', JSON.stringify(updatedHistory));

                setTimeout(() => {
                    navigate('/dashboard');
                }, 1500);
            } else {
                setStatus('error');
                alert(data.message);
                setIsScanning(false);
            }
        } catch (error) {
            console.error("Login error:", error);
            setStatus('error');
            setIsScanning(false);
        }
    }, [webcamRef, navigate]);

    return (
        <div className="min-h-screen bg-slate-900 text-white flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-900 to-slate-900 items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="z-10 text-center">
                    <h2 className="text-4xl font-bold mb-4">Welcome Back</h2>
                    <p className="text-xl text-blue-200">Secure access to your mental health sanctuary.</p>
                </div>
            </div>

            {/* Right Side - Camera */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-950">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Face Login</h1>
                        <p className="text-slate-400 mt-2">Position your face within the frame</p>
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
                                className="absolute left-0 w-full h-1 bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]"
                            />
                        )}

                        {/* Status Overlays */}
                        {status === 'success' && (
                            <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center backdrop-blur-sm">
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-green-400">
                                    <CheckCircle size={64} />
                                    <p className="font-bold mt-2">Verified</p>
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
                ${status === 'idle' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
              `}
                        >
                            {status === 'scanning' ? (
                                <><Loader2 className="animate-spin" /> Verifying...</>
                            ) : (
                                <><Camera /> Scan Face</>
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-slate-500">Don't have an account? <Link to="/register" className="text-blue-400 hover:text-blue-300">Register here</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

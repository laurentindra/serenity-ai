import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse, Thermometer, Activity, Check, AlertTriangle, RefreshCw } from 'lucide-react';

const HealthScanner = ({ isOpen, onClose, emotion, onScanComplete }) => {
    const [step, setStep] = useState('scanning'); // scanning, result
    const [symptoms, setSymptoms] = useState([]);
    const [autoResult, setAutoResult] = useState(null);

    const remedyDatabase = {
        'Fever': { meds: ['Paracetamol', 'Ibuprofen'], home: ['Cool compress', 'Hydration', 'Rest'] },
        'Cough': { meds: ['Cough Syrup (e.g., Robitussin)', 'Lozenges'], home: ['Honey & Lemon Tea', 'Steam Inhalation', 'Warm Salt Water Gargle'] },
        'Headache': { meds: ['Aspirin', 'Paracetamol'], home: ['Rest in dark room', 'Hydration', 'Cold Pack'] },
        'Tired': { meds: ['Vitamin B12', 'Multivitamins'], home: ['Sleep (8hrs)', 'Power Nap', 'Balanced Meal'] },
        'Pale': { meds: ['Iron Supplements'], home: ['Iron-rich foods (Spinach, Red Meat)', 'Hydration'] }
    };

    // Auto-analyze based on emotion and random factors
    const performAutoAnalysis = () => {
        let detectedSymptoms = [];
        let status = 'Healthy';
        let color = 'text-green-500';
        let advice = "You seem to be in good health! Keep up your routine.";

        // Simulate detection based on emotion
        if (emotion === 'Sad' || emotion === 'Fear') {
            if (Math.random() > 0.3) detectedSymptoms.push('Tired');
            if (Math.random() > 0.5) detectedSymptoms.push('Pale');
        } else if (emotion === 'Stressed' || emotion === 'Angry') {
            if (Math.random() > 0.3) detectedSymptoms.push('Headache');
            if (Math.random() > 0.6) detectedSymptoms.push('Tired');
        }

        // Random chance for other symptoms (simulating real life)
        if (Math.random() > 0.7) detectedSymptoms.push('Cough'); // Increased chance for demo
        if (Math.random() > 0.8) detectedSymptoms.push('Fever');

        // Collect remedies
        let recommendedMeds = new Set();
        let recommendedHome = new Set();

        detectedSymptoms.forEach(symptom => {
            if (remedyDatabase[symptom]) {
                remedyDatabase[symptom].meds.forEach(m => recommendedMeds.add(m));
                remedyDatabase[symptom].home.forEach(h => recommendedHome.add(h));
            }
        });

        // Determine result based on detected symptoms
        if (detectedSymptoms.includes('Fever') || detectedSymptoms.includes('Cough')) {
            status = 'Potential Illness';
            color = 'text-red-500';
            advice = "You might be coming down with something. Rest and hydration are recommended. Consult a doctor if fever persists.";
        } else if (detectedSymptoms.includes('Tired') || detectedSymptoms.includes('Pale')) {
            status = 'Fatigue';
            color = 'text-orange-500';
            advice = "Your body needs rest. Try to get 8 hours of sleep tonight.";
        } else if (detectedSymptoms.includes('Headache')) {
            status = 'Stress Signs';
            color = 'text-yellow-500';
            advice = "You're showing physical signs of stress. Take a break and drink some water.";
        }

        const resultData = {
            status,
            color,
            advice,
            symptoms: detectedSymptoms,
            medicines: Array.from(recommendedMeds),
            homeRemedies: Array.from(recommendedHome)
        };

        setSymptoms(detectedSymptoms);
        setAutoResult(resultData);
        setStep('result');

        if (onScanComplete) {
            onScanComplete(resultData);
        }
    };

    // Mock scanning phase
    useEffect(() => {
        if (isOpen) {
            setStep('scanning');
            const timer = setTimeout(() => {
                performAutoAnalysis();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isOpen, emotion]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 w-full max-w-lg relative z-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
                {step === 'scanning' && (
                    <div className="text-center py-10">
                        <div className="relative w-32 h-32 mx-auto mb-8">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="w-full h-full border-4 border-blue-100 border-t-blue-500 rounded-full"
                            />
                            <HeartPulse className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500" size={40} />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Scanning Vitals...</h2>
                        <p className="text-slate-500">Analyzing facial markers and skin tone...</p>
                    </div>
                )}

                {step === 'result' && autoResult && (
                    <div className="text-center">
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${autoResult.status === 'Healthy' ? 'bg-green-100' : 'bg-orange-100'}`}>
                            {autoResult.status === 'Healthy' ? <Activity className={autoResult.color} size={40} /> : <AlertTriangle className={autoResult.color} size={40} />}
                        </div>
                        <h2 className={`text-3xl font-bold mb-2 ${autoResult.color}`}>{autoResult.status}</h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">{autoResult.advice}</p>

                        <div className="bg-slate-50 p-4 rounded-xl mb-4 text-left">
                            <h4 className="font-bold text-slate-700 mb-2 text-sm">Detected Symptoms:</h4>
                            <div className="flex flex-wrap gap-2">
                                {symptoms.length > 0 ? symptoms.map(s => (
                                    <span key={s} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600">{s}</span>
                                )) : <span className="text-slate-400 text-sm">None detected</span>}
                            </div>
                        </div>

                        {(autoResult.medicines.length > 0 || autoResult.homeRemedies.length > 0) && (
                            <div className="text-left space-y-4 mb-6">
                                {autoResult.medicines.length > 0 && (
                                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                        <h4 className="font-bold text-blue-800 mb-2 text-sm flex items-center gap-2">
                                            <Activity size={16} /> Recommended OTC Medicines
                                        </h4>
                                        <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
                                            {autoResult.medicines.map(m => <li key={m}>{m}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {autoResult.homeRemedies.length > 0 && (
                                    <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                                        <h4 className="font-bold text-green-800 mb-2 text-sm flex items-center gap-2">
                                            <RefreshCw size={16} /> Home Remedies
                                        </h4>
                                        <ul className="list-disc list-inside text-sm text-green-700 space-y-1">
                                            {autoResult.homeRemedies.map(r => <li key={r}>{r}</li>)}
                                        </ul>
                                    </div>
                                )}
                                <p className="text-xs text-slate-400 italic text-center mt-2">
                                    Disclaimer: This is an AI simulation. Consult a real doctor for medical advice.
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button
                                onClick={() => { setStep('scanning'); setTimeout(performAutoAnalysis, 2000); }}
                                className="flex-1 py-3 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition flex items-center justify-center gap-2"
                            >
                                <RefreshCw size={18} /> Rescan
                            </button>
                            <button
                                onClick={onClose}
                                className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition"
                            >
                                Close Report
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default HealthScanner;

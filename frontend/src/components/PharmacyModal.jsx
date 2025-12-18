import React, { useState, useEffect } from 'react';
import { X, ShoppingCart, Plus, Minus, CreditCard, CheckCircle, Pill } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PharmacyModal = ({ isOpen, onClose, recommendedMedicines = [] }) => {
    const [cart, setCart] = useState([]);
    const [orderPlaced, setOrderPlaced] = useState(false);

    // Mock Product Database
    const productDB = {
        'Paracetamol': { price: 5.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=para', desc: 'Pain reliever and fever reducer.' },
        'Ibuprofen': { price: 6.49, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=ibu', desc: 'Anti-inflammatory drug.' },
        'Cough Syrup': { price: 8.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=cough', desc: 'Soothes throat and suppresses cough.' },
        'Antihistamine': { price: 7.29, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=anti', desc: 'Relieves allergy symptoms.' },
        'Aspirin': { price: 4.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=asp', desc: 'Pain relief and heart health.' },
        'Vitamin C': { price: 12.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=vitc', desc: 'Immune system support.' },
        'Throat Lozenges': { price: 3.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=loz', desc: 'Soothes sore throat.' },
        'Decongestant': { price: 6.99, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=dec', desc: 'Relieves nasal congestion.' }
    };

    // Initialize cart with recommended items when modal opens
    useEffect(() => {
        if (isOpen && recommendedMedicines.length > 0) {
            const initialCart = recommendedMedicines.map(med => ({
                name: med,
                price: productDB[med]?.price || 9.99,
                quantity: 1,
                desc: productDB[med]?.desc || 'General health support.',
                image: productDB[med]?.image || `https://api.dicebear.com/7.x/shapes/svg?seed=${med}`
            }));
            setCart(initialCart);
            setOrderPlaced(false);
        }
    }, [isOpen, recommendedMedicines]);

    const updateQuantity = (index, change) => {
        const newCart = [...cart];
        newCart[index].quantity = Math.max(0, newCart[index].quantity + change);
        if (newCart[index].quantity === 0) {
            newCart.splice(index, 1);
        }
        setCart(newCart);
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = () => {
        setOrderPlaced(true);
        setTimeout(() => {
            onClose();
            setOrderPlaced(false);
        }, 3000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl w-full max-w-2xl relative z-10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="bg-emerald-600 p-6 text-white flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <ShoppingCart size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">E-Pharmacy</h2>
                            <p className="text-emerald-100 text-sm">Recommended for you</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="hover:bg-emerald-700 p-2 rounded-full transition">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                    {orderPlaced ? (
                        <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6"
                            >
                                <CheckCircle size={48} />
                            </motion.div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">Order Confirmed!</h3>
                            <p className="text-slate-500">Your medicines are on the way.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cart.length === 0 ? (
                                <div className="text-center py-12 text-slate-400">
                                    <Pill size={48} className="mx-auto mb-4 opacity-50" />
                                    <p>Your cart is empty.</p>
                                </div>
                            ) : (
                                cart.map((item, index) => (
                                    <motion.div
                                        key={item.name}
                                        layout
                                        className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4"
                                    >
                                        <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-slate-900">{item.name}</h3>
                                            <p className="text-xs text-slate-500">{item.desc}</p>
                                            <p className="text-emerald-600 font-bold mt-1">${item.price.toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                                            <button
                                                onClick={() => updateQuantity(index, -1)}
                                                className="p-1 hover:bg-white rounded-md shadow-sm transition text-slate-500"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(index, 1)}
                                                className="p-1 hover:bg-white rounded-md shadow-sm transition text-slate-500"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {!orderPlaced && (
                    <div className="p-6 bg-white border-t border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-slate-500">Total Amount</span>
                            <span className="text-2xl font-bold text-slate-900">${total.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            disabled={cart.length === 0}
                            className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <CreditCard size={20} /> Checkout Securely
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default PharmacyModal;

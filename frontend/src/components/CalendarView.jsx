import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Utensils, Smile } from 'lucide-react';

const CalendarView = ({ isOpen, onClose }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [history, setHistory] = useState({});

    useEffect(() => {
        if (isOpen) {
            // Load data
            const emotionHistory = JSON.parse(localStorage.getItem('emotionHistory') || '[]');
            const mealHistory = JSON.parse(localStorage.getItem('mealHistory') || '[]');

            // Process data into a lookup object: { "MM/DD/YYYY": { emotion: 'Happy', calories: 500 } }
            const data = {};

            emotionHistory.forEach(item => {
                if (!data[item.day]) data[item.day] = {};
                data[item.day].emotion = item.emotion;
            });

            mealHistory.forEach(item => {
                if (!data[item.date]) data[item.date] = {};
                if (!data[item.date].calories) data[item.date].calories = 0;
                data[item.date].calories += item.calories;
            });

            setHistory(data);
        }
    }, [isOpen]);

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);

        const days = [];

        // Empty slots for previous month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-24 bg-slate-50/50 rounded-xl"></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = new Date(year, month, day).toLocaleDateString();
            const dayData = history[dateStr];
            const isToday = new Date().toLocaleDateString() === dateStr;

            days.push(
                <div key={day} className={`h-24 p-2 rounded-xl border ${isToday ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-white'} relative group hover:shadow-md transition`}>
                    <span className={`text-sm font-bold ${isToday ? 'text-blue-600' : 'text-slate-700'}`}>{day}</span>

                    <div className="mt-2 space-y-1">
                        {dayData?.emotion && (
                            <div className="flex items-center gap-1 text-xs text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded-full w-fit">
                                <Smile size={10} className={
                                    dayData.emotion === 'Happy' ? 'text-green-500' :
                                        dayData.emotion === 'Stressed' ? 'text-red-500' :
                                            dayData.emotion === 'Calm' ? 'text-blue-500' : 'text-slate-400'
                                } />
                                <span className="truncate max-w-[50px]">{dayData.emotion}</span>
                            </div>
                        )}
                        {dayData?.calories > 0 && (
                            <div className="flex items-center gap-1 text-xs text-slate-600 bg-orange-50 px-1.5 py-0.5 rounded-full w-fit">
                                <Utensils size={10} className="text-orange-500" />
                                <span>{dayData.calories}</span>
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        return days;
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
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
                className="bg-white rounded-3xl p-8 w-full max-w-4xl h-[80vh] relative z-10 shadow-2xl flex flex-col"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
                            <CalendarViewIcon />
                        </div>
                        Wellness Calendar
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition">
                        <X className="text-slate-400" />
                    </button>
                </div>

                <div className="flex items-center justify-between mb-6 bg-slate-50 p-4 rounded-2xl">
                    <button onClick={prevMonth} className="p-2 hover:bg-white rounded-xl transition shadow-sm">
                        <ChevronLeft />
                    </button>
                    <h3 className="text-xl font-bold text-slate-800">
                        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h3>
                    <button onClick={nextMonth} className="p-2 hover:bg-white rounded-xl transition shadow-sm">
                        <ChevronRight />
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-4 mb-2 text-center">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                        <div key={d} className="text-sm font-bold text-slate-400 uppercase tracking-wider">{d}</div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-4 overflow-y-auto flex-1 p-1">
                    {renderCalendar()}
                </div>
            </motion.div>
        </div>
    );
};

const CalendarViewIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);

export default CalendarView;

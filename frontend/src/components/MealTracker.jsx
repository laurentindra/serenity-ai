import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Utensils, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MealTracker = ({ onOpenCalendar }) => {
    const [meals, setMeals] = useState([]);
    const [foodName, setFoodName] = useState('');
    const [calories, setCalories] = useState('');

    // Simple database of calories per 100g
    const foodDatabase = {
        'chicken': 165,
        'rice': 130,
        'apple': 52,
        'banana': 89,
        'egg': 155,
        'bread': 265,
        'milk': 42,
        'beef': 250,
        'potato': 77,
        'salmon': 208,
        'avocado': 160,
        'oats': 389,
        'pasta': 131,
        'yogurt': 59
    };

    useEffect(() => {
        const savedMeals = JSON.parse(localStorage.getItem('mealHistory') || '[]');
        setMeals(savedMeals);
    }, []);

    const detectCalories = (input) => {
        // Regex to match "food name" and "weight" (e.g., "chicken 100g", "200 gram rice")
        // Matches: (weight)(unit) (food) OR (food) (weight)(unit)
        const weightRegex = /(\d+)\s*(g|gram|grams|ml)/i;

        const weightMatch = input.match(weightRegex);
        if (!weightMatch) return;

        const weight = parseInt(weightMatch[1]);
        const lowerInput = input.toLowerCase();

        // Find which food is in the input
        const foodItem = Object.keys(foodDatabase).find(food => lowerInput.includes(food));

        if (foodItem) {
            const calPer100 = foodDatabase[foodItem];
            const calculatedCalories = Math.round((calPer100 * weight) / 100);
            setCalories(calculatedCalories.toString());
        }
    };

    const handleFoodNameChange = (e) => {
        const val = e.target.value;
        setFoodName(val);
        detectCalories(val);
    };

    const addMeal = (e) => {
        e.preventDefault();
        if (!foodName || !calories) return;

        const newMeal = {
            id: Date.now(),
            name: foodName,
            calories: parseInt(calories),
            date: new Date().toLocaleDateString()
        };

        const updatedMeals = [...meals, newMeal];
        setMeals(updatedMeals);
        localStorage.setItem('mealHistory', JSON.stringify(updatedMeals));

        setFoodName('');
        setCalories('');
    };

    const deleteMeal = (id) => {
        const updatedMeals = meals.filter(meal => meal.id !== id);
        setMeals(updatedMeals);
        localStorage.setItem('mealHistory', JSON.stringify(updatedMeals));
    };

    // Group meals by date
    const groupedMeals = meals.reduce((groups, meal) => {
        const date = meal.date;
        if (!groups[date]) {
            groups[date] = [];
        }
        groups[date].push(meal);
        return groups;
    }, {});

    // Sort dates descending (newest first)
    const sortedDates = Object.keys(groupedMeals).sort((a, b) => {
        // Parse "MM/DD/YYYY" to Date object for comparison
        return new Date(b) - new Date(a);
    });

    const today = new Date().toLocaleDateString();
    const caloriesToday = (groupedMeals[today] || []).reduce((acc, meal) => acc + meal.calories, 0);

    return (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-full flex flex-col">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Utensils className="text-orange-500" /> Meal Tracker
            </h2>

            <div className="mb-6">
                <div className="text-center p-4 bg-orange-50 rounded-2xl border border-orange-100 mb-4">
                    <p className="text-slate-500 text-sm mb-1">Calories Today</p>
                    <p className="text-3xl font-bold text-slate-900">{caloriesToday}</p>
                    <p className="text-xs text-slate-400">kcal</p>
                </div>

                <form onSubmit={addMeal} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="e.g., Chicken 100g"
                        value={foodName}
                        onChange={handleFoodNameChange}
                        className="flex-1 px-3 py-2 bg-slate-50 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <input
                        type="number"
                        placeholder="Kcal"
                        value={calories}
                        onChange={(e) => setCalories(e.target.value)}
                        className="w-20 px-3 py-2 bg-slate-50 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <button type="submit" className="p-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition">
                        <Plus size={20} />
                    </button>
                </form>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                <AnimatePresence>
                    {sortedDates.length === 0 ? (
                        <p className="text-center text-slate-400 text-sm py-4">No meals logged yet.</p>
                    ) : (
                        sortedDates.map(date => {
                            const dayMeals = groupedMeals[date];
                            const dayTotal = dayMeals.reduce((acc, m) => acc + m.calories, 0);
                            const isToday = date === today;

                            return (
                                <motion.div
                                    key={date}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <div
                                        className="flex items-center justify-between mb-2 sticky top-0 bg-white z-10 py-1 cursor-pointer hover:bg-slate-50 rounded-lg px-2 -mx-2 transition"
                                        onClick={onOpenCalendar}
                                        title="Open Calendar View"
                                    >
                                        <h3 className={`font-bold text-sm flex items-center gap-2 ${isToday ? 'text-blue-600' : 'text-slate-500'}`}>
                                            <Calendar size={14} />
                                            {isToday ? 'Today' : date}
                                        </h3>
                                        <span className="text-xs font-medium bg-slate-100 px-2 py-1 rounded-full text-slate-600">
                                            {dayTotal} kcal
                                        </span>
                                    </div>
                                    <div className="space-y-2">
                                        {dayMeals.map(meal => (
                                            <motion.div
                                                key={meal.id}
                                                layout
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 20 }}
                                                className="flex justify-between items-center p-3 bg-slate-50 rounded-xl group hover:bg-slate-100 transition"
                                            >
                                                <div>
                                                    <p className="font-medium text-slate-800 text-sm">{meal.name}</p>
                                                    <p className="text-xs text-slate-500">{meal.calories} kcal</p>
                                                </div>
                                                <button
                                                    onClick={() => deleteMeal(meal.id)}
                                                    className="text-slate-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default MealTracker;


import React from 'react';
import { Sparkles, Moon, Sun, Heart, Coffee, BookOpen, Star } from 'lucide-react';

export const RAMADAN_QUOTES = [
  "Bulan di mana setiap kebaikan dilipatgandakan. Semangat ya, Shaliha!",
  "Ramadhan adalah kesempatan untuk menata kembali hati dan langkah.",
  "Jangan biarkan puasamu hanya menahan lapar dan dahaga saja.",
  "Sebaik-baiknya istirahat adalah dengan mengingat Allah.",
  "Satu ayat Al-Qur'an adalah cahaya di hari kiamat.",
  "Kesabaran adalah kunci surga, dan Ramadhan adalah madrasah kesabaran."
];

export const INITIAL_TASKS = [
  { id: '1', title: 'Shalat 5 Waktu', completed: false, category: 'daily' },
  { id: '2', title: 'Tadarus 1 Juz', completed: false, category: 'daily' },
  { id: '3', title: 'Sedekah Subuh', completed: false, category: 'daily' },
  { id: '4', title: 'Dzikir Pagi & Petang', completed: false, category: 'daily' },
  { id: '5', title: 'Bantu Orang Tua', completed: false, category: 'daily' },
  { id: '6', title: 'Skincare Routine', completed: false, category: 'daily' },
  { id: '7', title: 'Journaling Malam', completed: false, category: 'daily' },
];

export const MONTHLY_GOALS = [
  { id: 'm1', title: 'Khatam Al-Qur’an 30 Juz', completed: false, category: 'monthly' },
  { id: 'm2', title: 'Sedekah Minimal 10x', completed: false, category: 'monthly' },
  { id: 'm3', title: 'Shalat Tahajud 10 Hari', completed: false, category: 'monthly' },
  { id: 'm4', title: 'No Overthinking Challenge', completed: false, category: 'monthly' },
  { id: 'm5', title: 'Healthy Skin Consistency', completed: false, category: 'monthly' },
];

export const PRAYER_NAMES = [
  { name: 'Subuh', isSunnah: false },
  { name: 'Dzuhur', isSunnah: false },
  { name: 'Ashar', isSunnah: false },
  { name: 'Maghrib', isSunnah: false },
  { name: 'Isya', isSunnah: false },
  { name: 'Tahajud', isSunnah: true },
  { name: 'Dhuha', isSunnah: true },
  { name: 'Witir', isSunnah: true },
  { name: 'Rawatib', isSunnah: true },
];

export const MOODS = [
  { emoji: '✨', label: 'Blessed' },
  { emoji: '🌸', label: 'Peaceful' },
  { emoji: '🌙', label: 'Tired' },
  { emoji: '💖', label: 'Grateful' },
  { emoji: '☁️', label: 'Pensive' },
];

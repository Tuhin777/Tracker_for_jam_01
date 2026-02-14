'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import CountdownTimer from '@/components/CountdownTimer';
import Heatmap from '@/components/Heatmap';
import { getTimeOfDayGreeting, generateHeatmapData } from '@/lib/utils';
import { Flame, Trophy, BookOpen, Video } from 'lucide-react';
import { DashboardStats, HeatmapData } from '@/types';

export default function DashboardPage() {
  const [greeting, setGreeting] = useState('');
  const [stats, setStats] = useState<DashboardStats>({
    total_topics: 138,
    completed_topics: 0,
    videos_watched: 0,
    notes_read: 0,
    completion_percentage: 0,
    streak_days: 0,
    last_activity: null,
  });
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([]);

  useEffect(() => {
    setGreeting(getTimeOfDayGreeting());
    
    // TODO: Fetch real data from Supabase
    // For now, using mock data
    const mockProgress = Array.from({ length: 50 }, (_, i) => ({
      completed_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    }));
    
    setHeatmapData(generateHeatmapData(mockProgress));
    setStats({
      total_topics: 138,
      completed_topics: 45,
      videos_watched: 32,
      notes_read: 28,
      completion_percentage: 32.6,
      streak_days: 7,
      last_activity: new Date().toISOString(),
    });
  }, []);

  const statCards = [
    {
      label: 'Completion',
      value: `${stats.completion_percentage.toFixed(1)}%`,
      icon: Trophy,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Topics Done',
      value: `${stats.completed_topics}/${stats.total_topics}`,
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Videos Watched',
      value: stats.videos_watched,
      icon: Video,
      color: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Day Streak',
      value: stats.streak_days,
      icon: Flame,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-light-text dark:text-dark-text">
          {greeting}, Future IITian! 🎯
        </h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-2">
          Keep pushing forward. Every topic you master brings you closer to your dream!
        </p>
      </motion.div>

      {/* Countdown Timer */}
      <CountdownTimer examDate="2026-02-08" />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl`} />
              <Icon className="w-8 h-8 text-light-accent dark:text-dark-accent mb-3" />
              <div className="text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text">
                {stat.value}
              </div>
              <div className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
            Overall Progress
          </h3>
          <span className="text-2xl font-bold text-light-accent dark:text-dark-accent">
            {stats.completion_percentage.toFixed(1)}%
          </span>
        </div>
        <div className="progress-bar">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stats.completion_percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="progress-fill"
          />
        </div>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-2">
          {stats.completed_topics} out of {stats.total_topics} topics completed
        </p>
      </motion.div>

      {/* Heatmap */}
      <Heatmap data={heatmapData} />

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold mb-4 text-light-text dark:text-dark-text">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary">
            Continue Learning
          </button>
          <button className="glass-button">
            Ask a Doubt
          </button>
          <button className="glass-button">
            View Leaderboard
          </button>
        </div>
      </motion.div>
    </div>
  );
}

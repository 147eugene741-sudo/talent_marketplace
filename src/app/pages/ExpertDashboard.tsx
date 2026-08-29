import { Star, TrendingUp, Users, Calendar, MessageCircle, Award, Clock, Edit, Power, Flag } from "lucide-react";
import { useState } from "react";

export default function ExpertDashboard() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const expertProfile = {
    name: 'Анна Смирнова',
    role: 'Senior Frontend Developer',
    expertRole: 'Наставник',
    avatar: 'АС',
    rating: 4.9,
    totalReviews: 47,
    totalSessions: 120,
    activeMentees: 8,
    joinedDate: 'Июнь 2024',
    bio: 'Более 8 лет в frontend-разработке. Специализируюсь на React, TypeScript и архитектуре современных веб-приложений.',
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'System Design', 'Mentoring']
  };

  const stats = [
    {
      label: 'Общий рейтинг',
      value: expertProfile.rating.toFixed(1),
      icon: Star,
      color: 'from-yellow-500 to-orange-500',
      suffix: '/5.0'
    },
    {
      label: 'Всего сессий',
      value: expertProfile.totalSessions,
      icon: Calendar,
      color: 'from-red-500 to-rose-500',
      suffix: ''
    },
    {
      label: 'Активных менти',
      value: expertProfile.activeMentees,
      icon: Users,
      color: 'from-rose-500 to-pink-500',
      suffix: ''
    },
    {
      label: 'Отзывов',
      value: expertProfile.totalReviews,
      icon: MessageCircle,
      color: 'from-green-500 to-emerald-500',
      suffix: ''
    },
  ];

  const recentSessions = [
    {
      id: 1,
      mentee: 'Иван Петров',
      role: 'Junior Frontend Developer',
      type: 'Наставничество',
      topic: 'React Hooks & State Management',
      date: '7 марта 2026',
      time: '14:00 - 15:00',
      status: 'upcoming',
      rating: null
    },
    {
      id: 2,
      mentee: 'Мария Козлова',
      role: 'Middle Frontend Developer',
      type: 'Консультация',
      topic: 'Code Review Best Practices',
      date: '5 марта 2026',
      time: '10:00 - 11:00',
      status: 'completed',
      rating: 5.0
    },
    {
      id: 3,
      mentee: 'Алексей Соколов',
      role: 'Junior Developer',
      type: 'Наставничество',
      topic: 'TypeScript Advanced Types',
      date: '3 марта 2026',
      time: '16:00 - 17:00',
      status: 'completed',
      rating: 4.8
    },
    {
      id: 4,
      mentee: 'Елена Волкова',
      role: 'Middle Frontend Developer',
      type: 'Тренинг',
      topic: 'Performance Optimization',
      date: '1 марта 2026',
      time: '11:00 - 12:30',
      status: 'completed',
      rating: 5.0
    },
  ];

  const reviews = [
    {
      id: 1,
      mentee: 'Иван Петров',
      rating: 5.0,
      date: '5 марта 2026',
      comment: 'Отличное объяснение сложных концепций React! Анна помогла мне разобраться с паттернами и лучшими практиками.',
      topic: 'React Patterns'
    },
    {
      id: 2,
      mentee: 'Мария Козлова',
      rating: 4.8,
      date: '3 марта 2026',
      comment: 'Очень полезная сессия по code review. Получила много практических советов для улучшения качества кода.',
      topic: 'Code Review'
    },
    {
      id: 3,
      mentee: 'Алексей Соколов',
      rating: 5.0,
      date: '1 марта 2026',
      comment: 'Превосходное наставничество! Анна всегда терпелива и дает четкие примеры. Мой прогресс заметно ускорился.',
      topic: 'Mentorship'
    },
  ];

  const activities = [
    {
      month: 'Январь 2026',
      sessions: 18,
      hours: 22,
      avgRating: 4.9
    },
    {
      month: 'Февраль 2026',
      sessions: 15,
      hours: 19,
      avgRating: 4.8
    },
    {
      month: 'Март 2026',
      sessions: 12,
      hours: 15,
      avgRating: 5.0
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Кабинет эксперта</h1>
        <p className="text-slate-600">Управляйте вашими сессиями, просматривайте рейтинг и отзывы</p>
      </div>

      {/* Expert Profile Card */}
      <div className="rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-8 shadow-2xl">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-3xl shadow-xl border-2 border-white/30">
            {expertProfile.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div className="text-white">
                <h2 className="text-3xl font-bold mb-2">{expertProfile.name}</h2>
                <p className="text-xl text-red-100 mb-2">{expertProfile.role}</p>
                <span className="inline-block px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-white text-sm font-medium border border-white/30">
                  {expertProfile.expertRole}
                </span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-6 h-6 fill-yellow-300 text-yellow-300" />
                  <span className="text-3xl font-bold text-white">{expertProfile.rating}</span>
                </div>
                <p className="text-sm text-red-100">Общий рейтинг</p>
              </div>
            </div>
            <p className="text-red-100 mb-4">{expertProfile.bio}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {expertProfile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-white text-sm font-medium border border-white/30"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white font-medium hover:bg-white/30 transition-all flex items-center gap-2 border border-white/30"
              >
                <Edit className="w-4 h-4" />
                Редактировать профиль
              </button>
              <button
                onClick={() => setIsAvailable(!isAvailable)}
                className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 border ${
                  isAvailable
                    ? 'bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30'
                    : 'bg-red-500/30 backdrop-blur-sm text-white border-red-300/50 hover:bg-red-500/40'
                }`}
              >
                <Power className="w-4 h-4" />
                {isAvailable ? 'Доступен для записи' : 'Не доступен'}
              </button>
            </div>
            <p className="text-red-100 text-sm mt-2">Эксперт с {expertProfile.joinedDate}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index}
              className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {stat.value}
                    <span className="text-lg text-slate-600 ml-1">{stat.suffix}</span>
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Sessions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Sessions */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-600" />
              Последние сессии
            </h3>
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <div
                  key={session.id}
                  className={`
                    rounded-xl p-4 border transition-all
                    ${session.status === 'upcoming' 
                      ? 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200' 
                      : 'bg-slate-50 border-slate-200'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold">
                        {session.mentee.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{session.mentee}</h4>
                        <p className="text-sm text-slate-600">{session.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {session.status === 'upcoming' ? (
                        <span className="inline-block px-3 py-1 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-medium">
                          Предстоящая
                        </span>
                      ) : session.rating ? (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-slate-900">{session.rating}</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="ml-13">
                    <p className="text-sm text-slate-700 mb-2">
                      <span className="inline-block px-2 py-1 rounded-md bg-white text-slate-700 text-xs font-medium mr-2">
                        {session.type}
                      </span>
                      {session.topic}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {session.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {session.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity History */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-600" />
              История активности
            </h3>
            <div className="space-y-3">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-slate-900">{activity.month}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-slate-900">{activity.avgRating}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600">Сессий проведено</p>
                      <p className="text-lg font-semibold text-slate-900">{activity.sessions}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Часов обучения</p>
                      <p className="text-lg font-semibold text-slate-900">{activity.hours}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Reviews */}
        <div className="space-y-6">
          {/* Recent Reviews */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-red-600" />
              Последние отзывы
            </h3>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="pb-4 border-b border-slate-200 last:border-0 last:pb-0"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-slate-900">{review.mentee}</p>
                      <p className="text-xs text-slate-600">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-slate-900">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">{review.comment}</p>
                  <span className="inline-block px-2 py-1 rounded-md bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-xs font-medium">
                    {review.topic}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-red-600" />
              Достижения эксперта
            </h3>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Топ эксперт</p>
                    <p className="text-xs text-slate-600">Рейтинг 4.9+</p>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-lg">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">100+ сессий</p>
                    <p className="text-xs text-slate-600">Опытный наставник</p>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Лучший ментор 2025</p>
                    <p className="text-xs text-slate-600">По отзывам коллег</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { User, Mail, Briefcase, Star, TrendingUp, Target, Calendar, Award, BookOpen, MessageCircle, Heart, Activity } from "lucide-react";
import { useState } from "react";
import AchievementModal from "../components/AchievementModal";

type TabType = 'overview' | 'experts';

export default function Profile() {
  const [selectedAchievement, setSelectedAchievement] = useState<typeof achievements[0] | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [favorites, setFavorites] = useState<number[]>([1, 3]);

  const profile = {
    name: 'Александр Соколов',
    role: 'Middle Frontend Developer',
    department: 'Продуктовая команда',
    email: 'a.sokolov@company.com',
    joinDate: 'Январь 2024',
    avatar: 'АС'
  };

  const skills = [
    { name: 'React', level: 85, category: 'technical' },
    { name: 'TypeScript', level: 80, category: 'technical' },
    { name: 'Node.js', level: 65, category: 'technical' },
    { name: 'Коммуникация', level: 90, category: 'soft' },
    { name: 'Тимлидерство', level: 60, category: 'soft' },
    { name: 'Презентации', level: 75, category: 'soft' },
  ];

  const reviewResults = [
    {
      period: 'Q4 2025',
      rating: 4.5,
      strengths: ['Качество кода', 'Командная работа', 'Инициативность'],
      improvements: ['Архитектура', 'Публичные выступления']
    }
  ];

  const completedCourses = [
    {
      id: 1,
      title: 'TypeScript Pro',
      instructor: 'Анна Смирнова',
      completedDate: '5 марта 2026',
      grade: 'Отлично'
    },
    {
      id: 2,
      title: 'Git Advanced',
      instructor: 'Дмитрий Петров',
      completedDate: '12 февраля 2026',
      grade: 'Хорошо'
    }
  ];

  const consultationHistory = [
    {
      id: 1,
      expert: 'Анна Смирнова',
      expertRole: 'Senior Frontend Developer',
      topic: 'Code Review React-проекта',
      date: '8 марта 2026',
      notes: 'Обсудили архитектуру компонентов и оптимизацию производительности',
      myRating: 5,
      myReview: 'Анна провела отличный code review. Указала на проблемы с производительностью и предложила конкретные решения.'
    },
    {
      id: 2,
      expert: 'Мария Иванова',
      expertRole: 'UX/UI Designer',
      topic: 'UX исследования',
      date: '1 марта 2026',
      notes: 'Изучили методы проведения пользовательских интервью',
      myRating: 5,
      myReview: 'Очень полезная сессия! Мария помогла систематизировать знания по UX-исследованиям.'
    },
    {
      id: 3,
      expert: 'Дмитрий Петров',
      expertRole: 'Lead Backend Developer',
      topic: 'Микросервисная архитектура',
      date: '15 февраля 2026',
      notes: 'Разобрали паттерны проектирования микросервисов',
      myRating: 4,
      myReview: 'Хорошая консультация, но хотелось бы больше практических примеров.'
    }
  ];

  const currentActivities = [
    {
      id: 1,
      type: 'course',
      title: 'Advanced React Patterns',
      status: 'В процессе',
      progress: 60,
      deadline: '30 мая 2026'
    },
    {
      id: 2,
      type: 'consultation',
      title: 'Консультация с Анной Смирновой',
      status: 'Запланирована',
      date: '20 мая 2026, 14:00'
    }
  ];

  const favoriteExperts = [
    {
      id: 1,
      name: 'Анна Смирнова',
      role: 'Senior Frontend Developer',
      avatar: 'АС',
      rating: 4.9,
      sessions: 3
    },
    {
      id: 3,
      name: 'Дмитрий Петров',
      role: 'Lead Backend Developer',
      avatar: 'ДП',
      rating: 4.7,
      sessions: 1
    }
  ];

  const toggleFavorite = (expertId: number) => {
    setFavorites(prev =>
      prev.includes(expertId)
        ? prev.filter(id => id !== expertId)
        : [...prev, expertId]
    );
  };

  const workPlan = [
    {
      id: 1,
      goal: 'Повысить навыки архитектуры frontend-приложений',
      status: 'in-progress',
      progress: 40,
      deadline: 'Июнь 2026',
      actions: [
        'Пройти курс "Advanced React Patterns"',
        'Провести 2 внутренних митапа о лучших практиках',
        'Разработать архитектуру нового модуля'
      ]
    },
    {
      id: 2,
      goal: 'Развить навыки менторства',
      status: 'in-progress',
      progress: 65,
      deadline: 'Май 2026',
      actions: [
        'Стать ментором для Junior разработчика',
        'Провести 10+ сессий менторства',
        'Получить обратную связь от менти'
      ]
    },
    {
      id: 3,
      goal: 'Улучшить навыки публичных выступлений',
      status: 'planned',
      progress: 0,
      deadline: 'Сентябрь 2026',
      actions: [
        'Пройти курс "Эффективная коммуникация в команде"',
        'Выступить на внутренней конференции',
        'Провести воркшоп для команды'
      ]
    }
  ];

  const achievements = [
    { 
      title: 'Лучший новичок года', 
      date: '2024', 
      icon: Award,
      description: 'Награда за выдающиеся успехи в адаптации и вклад в работу команды в первый год работы в компании.',
      criteria: [
        'Успешно завершить испытательный срок с оценкой 4.5+',
        'Внести значимый вклад в минимум 3 проекта',
        'Получить положительные отзывы от коллег и руководителя',
        'Проявить инициативу в улучшении процессов'
      ]
    },
    { 
      title: '50+ code reviews', 
      date: '2025', 
      icon: Star,
      description: 'Достижение за активное участие в процессе code review и помощь коллегам в повышении качества кода.',
      criteria: [
        'Провести минимум 50 качественных code reviews',
        'Средняя оценка полезности отзывов от коллег 4.0+',
        'Помочь выявить и предотвратить критические баги',
        'Делиться best practices с командой'
      ]
    },
    { 
      title: 'Успешный проект', 
      date: '2025', 
      icon: TrendingUp,
      description: 'Признание за ключевую роль в успешной реализации важного для компании проекта.',
      criteria: [
        'Завершить проект в срок и в рамках бюджета',
        'Достичь всех ключевых показателей эффективности',
        'Получить оценку 4.5+ от стейкхолдеров проекта',
        'Продемонстрировать лидерство и командную работу'
      ]
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Мой профиль</h1>
        <p className="text-slate-600">Результаты ревью, навыки и индивидуальный план развития</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 font-medium transition-colors relative ${
            activeTab === 'overview'
              ? 'text-red-600'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Обзор
          {activeTab === 'overview' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-rose-600"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('experts')}
          className={`px-6 py-3 font-medium transition-colors relative ${
            activeTab === 'experts'
              ? 'text-red-600'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Мои эксперты
          {activeTab === 'experts' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-rose-600"></div>
          )}
        </button>
      </div>

      {/* Profile Card */}
      <div className="rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-8 shadow-2xl">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-3xl shadow-xl border-2 border-white/30">
            {profile.avatar}
          </div>
          <div className="flex-1 text-white">
            <h2 className="text-3xl font-bold mb-2">{profile.name}</h2>
            <p className="text-xl text-red-100 mb-4">{profile.role}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>{profile.department}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>В компании с {profile.joinDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Activities */}
            <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-600" />
                Текущие активности
              </h3>
              <div className="space-y-3">
                {currentActivities.map((activity) => (
                  <div key={activity.id} className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-100">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                        <p className="text-sm text-slate-600">{activity.type === 'course' ? 'Обучение' : 'Консультация'}</p>
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-medium">
                        {activity.status}
                      </span>
                    </div>
                    {activity.type === 'course' && activity.progress !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-slate-600">Прогресс</span>
                          <span className="text-sm font-semibold text-slate-900">{activity.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
                          <div
                            className="h-full bg-gradient-to-r from-red-600 to-rose-600 transition-all duration-300"
                            style={{ width: `${activity.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-slate-500">Срок: {activity.deadline}</p>
                      </div>
                    )}
                    {activity.type === 'consultation' && activity.date && (
                      <p className="text-sm text-slate-700 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-red-600" />
                        {activity.date}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Work Plan - NOW FIRST */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-red-600" />
              Индивидуальный план работы
            </h3>
            <div className="space-y-4">
              {workPlan.map((plan) => (
                <div
                  key={plan.id}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-1">{plan.goal}</h4>
                      <p className="text-sm text-slate-600">Срок: {plan.deadline}</p>
                    </div>
                    <span className={`
                      px-3 py-1 rounded-lg text-xs font-medium
                      ${plan.status === 'in-progress' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                        : 'bg-slate-200 text-slate-700'
                      }
                    `}>
                      {plan.status === 'in-progress' ? 'В процессе' : 'Запланировано'}
                    </span>
                  </div>
                  
                  {plan.progress > 0 && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-600">Прогресс</span>
                        <span className="text-sm font-semibold text-slate-900">{plan.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-red-600 to-rose-600 transition-all duration-300"
                          style={{ width: `${plan.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Действия:</p>
                    <ul className="space-y-1">
                      {plan.actions.map((action, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-red-600 mt-1">•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review Results */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-red-600" />
              Результаты последнего ревью
            </h3>
            {reviewResults.map((review, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-600">{review.period}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                      {review.rating}
                    </span>
                    <span className="text-slate-600">/5.0</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Сильные стороны</p>
                    <div className="flex flex-wrap gap-2">
                      {review.strengths.map((strength, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 text-sm font-medium"
                        >
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Зоны роста</p>
                    <div className="flex flex-wrap gap-2">
                      {review.improvements.map((improvement, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 text-sm font-medium"
                        >
                          {improvement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Skills */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Навыки</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3">Технические</p>
                <div className="space-y-3">
                  {skills.filter(s => s.category === 'technical').map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-700">{skill.name}</span>
                        <span className="text-sm font-semibold text-slate-900">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-red-600 to-rose-600 rounded-full transition-all duration-300"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-700 mb-3">Soft Skills</p>
                <div className="space-y-3">
                  {skills.filter(s => s.category === 'soft').map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-700">{skill.name}</span>
                        <span className="text-sm font-semibold text-slate-900">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-rose-600 to-pink-600 rounded-full transition-all duration-300"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Достижения</h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 hover:from-blue-100 hover:to-purple-100 transition-all cursor-pointer"
                    onClick={() => setSelectedAchievement(achievement)}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-lg">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-slate-900">{achievement.title}</p>
                      <p className="text-xs text-slate-600">{achievement.date}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
        </div>
      )}

      {activeTab === 'experts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Consultation History with Reviews */}
            <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-red-600" />
                История консультаций
              </h3>
              <div className="space-y-4">
                {consultationHistory.map((consultation) => (
                  <div key={consultation.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold">
                          {consultation.expert.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">{consultation.expert}</h4>
                          <p className="text-sm text-slate-600">{consultation.expertRole}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleFavorite(consultation.id)}
                        className="transition-colors"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            favorites.includes(consultation.id)
                              ? 'fill-red-500 text-red-500'
                              : 'text-slate-400 hover:text-red-500'
                          }`}
                        />
                      </button>
                    </div>
                    <div className="mb-3">
                      <h5 className="font-medium text-slate-900 mb-1">{consultation.topic}</h5>
                      <p className="text-sm text-slate-700 mb-2">{consultation.notes}</p>
                      <span className="text-xs text-slate-500">{consultation.date}</span>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-slate-700">Моя оценка:</span>
                        <div className="flex items-center gap-1">
                          {[...Array(consultation.myRating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 italic">"{consultation.myReview}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Favorite Experts */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                Избранные эксперты
              </h3>
              <div className="space-y-3">
                {favoriteExperts.map((expert) => (
                  <div key={expert.id} className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold">
                        {expert.avatar}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">{expert.name}</h4>
                        <p className="text-xs text-slate-600">{expert.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-slate-900">{expert.rating}</span>
                      </div>
                      <span className="text-slate-600">{expert.sessions} сессий</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievement Modal */}
      {selectedAchievement && (
        <AchievementModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      )}
    </div>
  );
}
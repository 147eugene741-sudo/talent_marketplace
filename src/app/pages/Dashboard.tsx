import { Users, BookOpen, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { Link } from "react-router";

export default function Dashboard() {
  const blogPosts = [
    {
      id: 1,
      title: 'Новая программа развития лидерских навыков',
      category: 'Обучение',
      date: '6 марта 2026',
      excerpt: 'Мы запустили новую программу для развития soft skills и лидерских компетенций. Программа включает воркшопы, менторство и практические кейсы.',
      image: '🎯',
      color: 'from-red-500 to-rose-500'
    },
    {
      id: 2,
      title: 'Итоги квартала: 500+ успешных сессий менторства',
      category: 'Новости',
      date: '4 марта 2026',
      excerpt: 'В первом квартале 2026 года наши эксперты провели более 500 сессий. Средний рейтинг составил 4.8 из 5.0. Читайте интервью с топ-менторами.',
      image: '🏆',
      color: 'from-rose-500 to-pink-500'
    },
    {
      id: 3,
      title: 'Новые эксперты в области Data Science',
      category: 'Эксперты',
      date: '2 марта 2026',
      excerpt: 'К нашей платформе присоединились 5 новых экспертов по машинному обучению и анализу данных. Познакомьтесь с их профилями и запишитесь на консультацию.',
      image: '🤝',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      title: 'Внутренняя конференция TechTalks 2026',
      category: 'События',
      date: '28 февраля 2026',
      excerpt: 'Приглашаем на ежегодную конференцию TechTalks! Доклады наших экспертов, воркшопы и нетворкинг. Регистрация открыта до 15 марта.',
      image: '🎤',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const quickActions = [
    {
      title: 'Найти эксперта',
      description: 'Найдите ментора или консультанта для развития навыков',
      href: '/marketplace',
      icon: Users,
      color: 'from-red-600 to-rose-600'
    },
    {
      title: 'Каталог обучений',
      description: 'Прокачайте свои навыки на внутренних курсах',
      href: '/learnings',
      icon: BookOpen,
      color: 'from-orange-600 to-red-600'
    },
  ];

  const recentActivity = [
    { 
      expert: 'Анна Смирнова',
      role: 'Senior Frontend Developer',
      expertAction: 'провела тренинг',
      type: 'Тренинг',
      topic: 'React Best Practices',
      date: '5 марта 2026'
    },
    { 
      expert: 'Дмитрий Петров',
      role: 'Lead Backend Developer',
      expertAction: 'провел консультацию',
      type: 'Консультация',
      topic: 'Микросервисная архитектура',
      date: '3 марта 2026'
    },
    { 
      expert: 'Мария Иванова',
      role: 'UX/UI Designer',
      expertAction: 'провела коуч-сессию',
      type: 'Коуч-сессия',
      topic: 'Design Systems',
      date: '1 марта 2026'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section - Condensed */}
      <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent mb-2">
          Добро пожаловать в TalentHub
        </h1>
        <p className="text-slate-700 mb-4">
          TalentHub — это маркетплейс внутренней экспертизы, где вы можете найти менторов и консультантов, развивать навыки через обучающие программы и делиться собственным опытом с коллегами. Здесь каждый может учиться и учить.
        </p>
        <Link
          to="/expert"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
        >
          <Sparkles className="w-5 h-5" />
          <span>Стать экспертом</span>
        </Link>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Быстрые действия</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.href}
                className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:scale-105"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{action.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{action.description}</p>
                <div className="flex items-center text-sm font-medium bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent group-hover:translate-x-1 transition-transform">
                  Перейти <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* T&D Blog Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-red-600" />
            Блог T&D: новости и события
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="group rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 cursor-pointer"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${post.color} flex items-center justify-center text-3xl shadow-lg`}>
                    {post.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-lg bg-gradient-to-r ${post.color} text-white text-xs font-medium shadow-md`}>
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-sm font-medium bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent group-hover:translate-x-1 transition-transform">
                  Читать далее <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Последние активности</h2>
        <div className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg overflow-hidden border border-white/20">
          {recentActivity.map((activity, index) => (
            <div 
              key={index}
              className={`p-6 hover:bg-white/60 transition-colors ${index !== recentActivity.length - 1 ? 'border-b border-slate-200' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold">
                      {activity.expert.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{activity.expert}</p>
                      <p className="text-sm text-slate-600">{activity.role}</p>
                    </div>
                  </div>
                  <div className="ml-13">
                    <p className="text-sm text-slate-700 mb-1">
                      <span className="font-medium text-slate-900">{activity.expertAction}</span>
                      {' '}
                      <span className="inline-block px-2 py-1 rounded-md bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-xs font-medium mx-2">
                        {activity.type}
                      </span>
                      по теме "{activity.topic}"
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
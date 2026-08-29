import { useState } from "react";
import { BookOpen, Clock, Users, Award, PlayCircle, CheckCircle, Sparkles } from "lucide-react";

interface Course {
  id: number;
  title: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  students: number;
  rating: number;
  description: string;
  skills: string[];
  progress?: number;
  enrolled?: boolean;
  inIDP?: boolean; // В индивидуальном плане развития
  format: 'sync' | 'async'; // Синхронный или асинхронный
  hasFeedback: boolean; // Обратная связь от преподавателя
  completed?: boolean; // Курс завершен
}

export default function Learnings() {
  const [viewMode, setViewMode] = useState<'all' | 'my'>('all');
  const [filter, setFilter] = useState<'all' | 'enrolled' | 'recommended'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'Все категории',
    'Разработка',
    'Дизайн',
    'Менеджмент',
    'Soft Skills',
    'Data Science',
    'DevOps'
  ];

  const courses: Course[] = [
    {
      id: 1,
      title: 'Advanced React Patterns',
      instructor: 'Анна Смирнова',
      instructorAvatar: 'АС',
      category: 'Разработка',
      level: 'advanced',
      duration: '6 недель',
      students: 45,
      rating: 4.9,
      description: 'Глубокое погружение в продвинутые паттерны React: Compound Components, Render Props, Higher-Order Components и Hooks.',
      skills: ['React', 'TypeScript', 'Design Patterns'],
      progress: 65,
      enrolled: true,
      inIDP: true,
      format: 'sync',
      hasFeedback: true,
      completed: false
    },
    {
      id: 2,
      title: 'Микросервисная архитектура на практике',
      instructor: 'Дмитрий Петров',
      instructorAvatar: 'ДП',
      category: 'Разработка',
      level: 'intermediate',
      duration: '8 недель',
      students: 38,
      rating: 4.8,
      description: 'Изучение принципов построения микросервисных систем, обмен данными, контейнеризация и оркестрация.',
      skills: ['Microservices', 'Docker', 'Kubernetes'],
      enrolled: false,
      inIDP: false,
      format: 'async',
      hasFeedback: false,
      completed: false
    },
    {
      id: 3,
      title: 'UX Research: от гипотезы к инсайту',
      instructor: 'Мария Иванова',
      instructorAvatar: 'МИ',
      category: 'Дизайн',
      level: 'beginner',
      duration: '4 недели',
      students: 52,
      rating: 5.0,
      description: 'Научитесь проводить качественные и количественные исследования, анализировать данные и презентовать результаты.',
      skills: ['UX Research', 'User Testing', 'Analytics'],
      progress: 30,
      enrolled: true,
      inIDP: false,
      format: 'sync',
      hasFeedback: true,
      completed: false
    },
    {
      id: 4,
      title: 'DevOps: CI/CD на практике',
      instructor: 'Алексей Козлов',
      instructorAvatar: 'АК',
      category: 'DevOps',
      level: 'intermediate',
      duration: '5 недель',
      students: 29,
      rating: 4.7,
      description: 'Настройка процессов непрерывной интеграции и доставки с использованием современных инструментов.',
      skills: ['CI/CD', 'GitLab', 'Jenkins', 'Docker'],
      enrolled: false,
      inIDP: false,
      format: 'async',
      hasFeedback: true,
      completed: false
    },
    {
      id: 5,
      title: 'Product Management Essentials',
      instructor: 'Елена Волкова',
      instructorAvatar: 'ЕВ',
      category: 'Менеджмент',
      level: 'beginner',
      duration: '6 недель',
      students: 67,
      rating: 4.9,
      description: 'Основы продуктового менеджмента: от идеи до запуска продукта. Метрики, приоритизация, работа со stakeholders.',
      skills: ['Product Management', 'Agile', 'Metrics'],
      enrolled: false,
      inIDP: false,
      format: 'sync',
      hasFeedback: true,
      completed: false
    },
    {
      id: 6,
      title: 'Эффективная коммуникация в команде',
      instructor: 'Сергей Морозов',
      instructorAvatar: 'СМ',
      category: 'Soft Skills',
      level: 'beginner',
      duration: '3 недели',
      students: 89,
      rating: 4.8,
      description: 'Развитие навыков эффективного общения, презентации идей и разрешения конфликтов в команде.',
      skills: ['Communication', 'Teamwork', 'Conflict Resolution'],
      enrolled: false,
      inIDP: true,
      format: 'async',
      hasFeedback: false,
      completed: false
    },
    {
      id: 7,
      title: 'Machine Learning для начинающих',
      instructor: 'Ольга Новикова',
      instructorAvatar: 'ОН',
      category: 'Data Science',
      level: 'beginner',
      duration: '10 недель',
      students: 41,
      rating: 4.7,
      description: 'Введение в машинное обучение: основные алгоритмы, работа с данными и практические кейсы.',
      skills: ['Machine Learning', 'Python', 'Data Analysis'],
      enrolled: false,
      inIDP: false,
      format: 'sync',
      hasFeedback: true,
      completed: false
    },
    {
      id: 8,
      title: 'TypeScript Pro',
      instructor: 'Анна Смирнова',
      instructorAvatar: 'АС',
      category: 'Разработка',
      level: 'advanced',
      duration: '4 недели',
      students: 33,
      rating: 4.9,
      description: 'Продвинутые возможности TypeScript: conditional types, mapped types, утилиты типов и best practices.',
      skills: ['TypeScript', 'Advanced Types'],
      progress: 100,
      enrolled: true,
      inIDP: false,
      format: 'async',
      hasFeedback: true,
      completed: true
    },
  ];

  const levelLabels = {
    beginner: 'Начальный',
    intermediate: 'Средний',
    advanced: 'Продвинутый'
  };

  const levelColors = {
    beginner: 'from-green-500 to-emerald-500',
    intermediate: 'from-red-500 to-rose-500',
    advanced: 'from-rose-500 to-pink-500'
  };

  const filteredCourses = courses.filter(course => {
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'enrolled' && course.enrolled) ||
      (filter === 'recommended' && !course.enrolled);
    const matchesCategory = 
      selectedCategory === 'all' || 
      selectedCategory === 'Все категории' ||
      course.category === selectedCategory;
    return matchesFilter && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Каталог обучений</h1>
        <p className="text-slate-600">Развивайте навыки с помощью внутренних образовательных программ</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'enrolled', 'recommended'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`
              px-6 py-3 rounded-xl font-medium transition-all
              ${filter === type
                ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg'
                : 'bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white border border-white/20'
              }
            `}
          >
            {type === 'all' ? 'Все курсы' : type === 'enrolled' ? 'Мои курсы' : 'Рекомендованные'}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <div className="overflow-x-auto">
        <div className="flex gap-2 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                whitespace-nowrap px-4 py-2 rounded-lg font-medium text-sm transition-all
                ${selectedCategory === category || (selectedCategory === 'all' && category === 'Все категории')
                  ? 'bg-slate-900 text-white'
                  : 'bg-white/80 text-slate-700 hover:bg-white border border-white/20'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Всего курсов</p>
          <p className="text-2xl font-bold text-slate-900">{filteredCourses.length}</p>
        </div>
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Курсов в процессе</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
            {courses.filter(c => c.enrolled && c.progress && c.progress < 100).length}
          </p>
        </div>
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Завершено курсов</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {courses.filter(c => c.progress === 100).length}
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className={`group rounded-2xl bg-white/80 backdrop-blur-sm border shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
              course.inIDP ? 'border-purple-300 ring-2 ring-purple-200' : 'border-white/20'
            }`}
          >
            {course.inIDP && (
              <div className="bg-gradient-to-r from-rose-600 to-pink-600 px-4 py-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">В вашем индивидуальном плане работы</span>
              </div>
            )}
            <div className="p-6">
              {/* Instructor Info */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold shadow-md">
                  {course.instructorAvatar}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-500">{course.format === 'sync' ? 'Преподаватель' : 'Автор'}</p>
                  <p className="text-sm font-medium text-slate-900">{course.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-0.5">Формат</p>
                  <div className="flex gap-1 items-center">
                    <span className="text-xs font-medium text-slate-900">
                      {course.format === 'sync' ? 'Синхронный' : 'Асинхронный'}
                    </span>
                    {course.hasFeedback && (
                      <CheckCircle className="w-3 h-3 text-green-600" title="С обратной связью" />
                    )}
                  </div>
                </div>
              </div>

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{course.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-lg bg-gradient-to-r ${levelColors[course.level]} text-white text-xs font-medium shadow-md`}>
                      {levelLabels[course.level]}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                      {course.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-700 mb-4">{course.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {course.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-md bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {course.students} студентов
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-yellow-500" />
                  {course.rating}
                </span>
              </div>

              {/* Progress Bar (for enrolled courses) */}
              {course.enrolled && course.progress !== undefined && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Прогресс</span>
                    <span className="text-sm font-semibold text-slate-900">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-red-600 to-rose-600 transition-all duration-300 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Action Button */}
              {course.enrolled ? (
                course.progress === 100 ? (
                  <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium shadow-lg flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Завершено</span>
                  </button>
                ) : (
                  <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                    <PlayCircle className="w-5 h-5" />
                    <span>Продолжить обучение</span>
                  </button>
                )
              ) : (
                <button className="w-full px-4 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Записаться на курс</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-600 text-lg">Курсы не найдены.</p>
        </div>
      )}
    </div>
  );
}
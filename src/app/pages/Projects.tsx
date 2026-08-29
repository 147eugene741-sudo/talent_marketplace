import { useState } from "react";
import { Briefcase, MapPin, Clock, Users, TrendingUp, CheckCircle, Filter, X } from "lucide-react";

interface Project {
  id: number;
  title: string;
  department: string;
  location: string;
  workFormat: 'remote' | 'hybrid' | 'office';
  type: 'project' | 'vacancy';
  duration: string;
  skills: string[];
  description: string;
  teamDescription: string;
  mainTasks: string[];
  team: number;
  matchScore: number;
  status: 'open' | 'urgent' | 'many-applications';
}

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'project' | 'vacancy'>('all');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [workFormatFilter, setWorkFormatFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Разработка мобильного приложения для внутренних сервисов',
      department: 'Продуктовая команда',
      location: 'Москва',
      workFormat: 'hybrid',
      type: 'project',
      duration: '3 месяца',
      skills: ['React Native', 'TypeScript', 'Mobile Development'],
      description: 'Ищем опытного мобильного разработчика для создания корпоративного приложения. Проект включает разработку с нуля, интеграцию с существующими API и настройку CI/CD.',
      teamDescription: 'Агильная команда из 4 человек: product owner, дизайнер, 2 разработчика',
      mainTasks: [
        'Разработка архитектуры мобильного приложения',
        'Интеграция с существующими REST API',
        'Реализация offline-first функциональности',
        'Настройка автоматизированного тестирования'
      ],
      team: 4,
      matchScore: 95,
      status: 'open'
    },
    {
      id: 2,
      title: 'Senior Backend Developer',
      department: 'Инженерная команда',
      location: 'Санкт-Петербург',
      workFormat: 'office',
      type: 'vacancy',
      duration: 'Постоянная позиция',
      skills: ['Node.js', 'PostgreSQL', 'Microservices', 'Cloud Architecture'],
      description: 'Требуется опытный бэкенд-разработчик для работы над высоконагруженными системами.',
      teamDescription: 'Команда из 8 инженеров, работающих над микросервисной архитектурой платформы',
      mainTasks: [
        'Проектирование и разработка микросервисов',
        'Оптимизация производительности баз данных',
        'Менторинг junior разработчиков',
        'Code review и поддержка качества кода'
      ],
      team: 8,
      matchScore: 88,
      status: 'urgent'
    },
    {
      id: 3,
      title: 'Редизайн корпоративного портала',
      department: 'Дизайн-команда',
      location: 'Удаленно',
      workFormat: 'remote',
      type: 'project',
      duration: '2 месяца',
      skills: ['UX/UI Design', 'Figma', 'Design Systems'],
      description: 'Нужен UX/UI дизайнер для обновления внутреннего портала компании.',
      teamDescription: 'Кросс-функциональная команда: UX/UI дизайнер, продакт-менеджер, frontend разработчик',
      mainTasks: [
        'Проведение UX исследований с сотрудниками',
        'Создание интерактивных прототипов',
        'Разработка дизайн-системы',
        'Подготовка UI-кита для разработчиков'
      ],
      team: 3,
      matchScore: 82,
      status: 'many-applications'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Инфраструктура',
      location: 'Москва',
      workFormat: 'hybrid',
      type: 'vacancy',
      duration: 'Постоянная позиция',
      skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform'],
      description: 'Ищем DevOps инженера для автоматизации процессов развертывания и поддержки облачной инфраструктуры.',
      teamDescription: 'Команда инфраструктуры из 5 DevOps инженеров',
      mainTasks: [
        'Автоматизация CI/CD процессов',
        'Управление Kubernetes кластерами',
        'Мониторинг и оптимизация инфраструктуры',
        'Внедрение Infrastructure as Code практик'
      ],
      team: 5,
      matchScore: 78,
      status: 'open'
    },
    {
      id: 5,
      title: 'Внедрение аналитической платформы',
      department: 'Data команда',
      location: 'Удаленно',
      workFormat: 'remote',
      type: 'project',
      duration: '4 месяца',
      skills: ['Python', 'Data Science', 'SQL', 'Analytics'],
      description: 'Проект по внедрению системы сбора и анализа данных для принятия бизнес-решений.',
      teamDescription: 'Data-команда: data engineer, аналитик, ML специалист, BI разработчик',
      mainTasks: [
        'Построение ETL пайплайнов',
        'Разработка дашбордов для бизнеса',
        'Настройка автоматизированных отчетов',
        'Создание предиктивных моделей'
      ],
      team: 6,
      matchScore: 91,
      status: 'open'
    },
    {
      id: 6,
      title: 'Frontend Tech Lead',
      department: 'Продуктовая команда',
      location: 'Москва',
      workFormat: 'hybrid',
      type: 'vacancy',
      duration: 'Постоянная позиция',
      skills: ['React', 'TypeScript', 'Leadership', 'Architecture'],
      description: 'Требуется технический лидер для управления frontend командой и разработки архитектуры фронтенд-приложений.',
      teamDescription: 'Управление командой из 10 frontend разработчиков разных уровней',
      mainTasks: [
        'Техническое лидерство frontend команды',
        'Проектирование архитектуры приложений',
        'Менторинг и развитие команды',
        'Участие в найме и онбординге'
      ],
      team: 10,
      matchScore: 85,
      status: 'urgent'
    },
  ];

  const filteredProjects = projects.filter(project => {
    const typeMatch = filter === 'all' || project.type === filter;
    const locationMatch = locationFilter === 'all' || project.location === locationFilter;
    const workFormatMatch = workFormatFilter === 'all' || project.workFormat === workFormatFilter;
    return typeMatch && locationMatch && workFormatMatch;
  });

  const locations = ['all', ...Array.from(new Set(projects.map(p => p.location)))];
  const workFormats = [
    { value: 'all', label: 'Все форматы' },
    { value: 'remote', label: 'Удаленно' },
    { value: 'hybrid', label: 'Гибрид' },
    { value: 'office', label: 'Офис' }
  ];

  const typeLabels = {
    project: 'Проект',
    vacancy: 'Вакансия',
  };

  const typeColors = {
    project: 'from-blue-500 to-cyan-500',
    vacancy: 'from-purple-500 to-pink-500',
  };

  const workFormatLabels = {
    remote: 'Удаленно',
    hybrid: 'Гибрид',
    office: 'Офис'
  };

  const statusLabels = {
    open: '',
    urgent: 'Срочная вакансия',
    'many-applications': 'Много откликов'
  };

  const statusColors = {
    urgent: 'from-red-500 to-orange-500',
    'many-applications': 'from-amber-500 to-yellow-500'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Карьера</h1>
        <p className="text-slate-600">Откликнитесь на внутренние проекты и вакансии, подходящие вашему профилю</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'project', 'vacancy'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`
              px-6 py-3 rounded-xl font-medium transition-all
              ${filter === type
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white border border-white/20'
              }
            `}
          >
            {type === 'all' ? 'Все' : type === 'project' ? 'Проекты' : 'Вакансии'}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <Filter className="w-5 h-5" />
          <span>Фильтры</span>
        </button>
        {showFilters && (
          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg text-slate-700 font-medium"
              >
                {locations.map(location => (
                  <option key={location} value={location}>
                    {location === 'all' ? 'Все локации' : location}
                  </option>
                ))}
              </select>
              <X
                onClick={() => setLocationFilter('all')}
                className="absolute top-2.5 right-2.5 w-4 h-4 text-slate-500 cursor-pointer"
              />
            </div>
            <div className="relative">
              <select
                value={workFormatFilter}
                onChange={(e) => setWorkFormatFilter(e.target.value)}
                className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg text-slate-700 font-medium"
              >
                {workFormats.map(format => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </select>
              <X
                onClick={() => setWorkFormatFilter('all')}
                className="absolute top-2.5 right-2.5 w-4 h-4 text-slate-500 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Всего возможностей</p>
          <p className="text-2xl font-bold text-slate-900">{filteredProjects.length}</p>
        </div>
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Высокое совпадение</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {filteredProjects.filter(p => p.matchScore >= 85).length}
          </p>
        </div>
        <div className="rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Срочные</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            {filteredProjects.filter(p => p.status === 'urgent' || p.status === 'many-applications').length}
          </p>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                    {statusLabels[project.status] && (
                      <span
                        className={`px-3 py-1 rounded-lg bg-gradient-to-r ${statusColors[project.status]} text-white text-xs font-medium shadow-md`}
                      >
                        {statusLabels[project.status]}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {project.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {project.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Команда: {project.team} чел.
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-4 py-2 rounded-xl bg-gradient-to-r ${typeColors[project.type]} text-white text-sm font-medium shadow-lg`}>
                    {typeLabels[project.type]}
                  </span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">
                      {project.matchScore}% совпадение
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-700 mb-4">{project.description}</p>

              {/* Work Format Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 text-sm font-medium">
                  <MapPin className="w-4 h-4" />
                  {workFormatLabels[project.workFormat]}
                </span>
              </div>

              {/* Team Description */}
              <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  О команде
                </h4>
                <p className="text-sm text-slate-700">{project.teamDescription}</p>
              </div>

              {/* Main Tasks */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-900 mb-2">Основные задачи:</h4>
                <ul className="space-y-2">
                  {project.mainTasks.map((task, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-900 mb-2">Требуемые навыки:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group-hover:scale-105">
                <CheckCircle className="w-5 h-5" />
                <span>Откликнуться</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-600 text-lg">Проекты не найдены.</p>
        </div>
      )}
    </div>
  );
}
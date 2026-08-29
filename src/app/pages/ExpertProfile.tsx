import { useParams, useNavigate } from "react-router";
import { Star, Calendar, MessageCircle, ArrowLeft, CheckCircle, Briefcase, Award, Clock, BookOpen } from "lucide-react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";

export default function ExpertProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);

  // Mock data - в реальном приложении это будет загружаться из API
  const expert = {
    id: 1,
    name: 'Анна Смирнова',
    role: 'Senior Frontend Developer',
    avatar: 'АС',
    expertRole: 'mentor' as const,
    rating: 4.9,
    reviews: 47,
    sessions: 120,
    bio: 'Более 8 лет в frontend-разработке. Специализируюсь на React, TypeScript и архитектуре современных веб-приложений.',
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'System Design', 'Mentoring'],
    introduction: 'Привет! Я Анна, frontend-разработчик с 8-летним опытом. Начинала с верстки лендингов, прошла путь до senior-позиции в продуктовых компаниях. Последние 3 года активно менторю — помогла 20+ коллегам вырасти от junior до middle. Больше всего люблю разбирать сложную архитектуру и находить простые решения. В менторстве ценю честность и практику — теория без кода не работает.',
    workload: 65,
    nextSlots: ['15 мая, 14:00', '16 мая, 11:00', '17 мая, 16:00'],
    portfolio: [
      {
        title: 'Редизайн админ-панели для 100k+ пользователей',
        description: 'Полная переработка интерфейса с миграцией на React + TypeScript. Снизили время загрузки на 60%, улучшили UX на основе исследований.',
        impact: 'Время выполнения операций сократилось на 40%',
        tech: ['React', 'TypeScript', 'GraphQL', 'Redis']
      },
      {
        title: 'Внедрение Design System в команде из 15 разработчиков',
        description: 'Создала и внедрила библиотеку компонентов, настроила CI/CD для автоматического деплоя сторибука.',
        impact: 'Скорость разработки новых фич выросла на 35%',
        tech: ['React', 'Storybook', 'Figma', 'TypeScript']
      }
    ],
    cases: [
      {
        title: 'Кейс: как я помогла junior-разработчику за 3 месяца дорасти до middle',
        story: 'Ко мне обратился разработчик с 1.5 годами опыта. Основная проблема — писал код, который работал, но его постоянно переписывали на ревью. Мы составили план: еженедельные сессии по разбору его PR, изучение паттернов, практика на реальных задачах. Через 3 месяца он успешно прошел внутреннее собеседование на middle.',
        result: 'Junior → Middle за 3 месяца'
      },
      {
        title: 'Кейс: спасение проекта с критическими проблемами производительности',
        story: 'Команда столкнулась с тем, что приложение начало тормозить при росте данных. Провела аудит кода, выявила 5 критических узких мест: избыточные ререндеры, отсутствие мемоизации, неоптимальные запросы. Провела серию воркшопов по оптимизации React-приложений. Результат: время загрузки снизилось с 8 секунд до 1.2 секунды.',
        result: 'Производительность улучшена в 6.5 раз'
      }
    ],
    teachingCourses: [
      {
        id: 1,
        title: 'TypeScript Pro',
        format: 'Тренинг',
        participants: 25,
        rating: 4.9
      },
      {
        id: 2,
        title: 'React Best Practices',
        format: 'Воркшоп',
        participants: 40,
        rating: 4.8
      }
    ],
    canHelpWith: [
      {
        title: 'Code Review вашего React-проекта',
        description: 'Разберу ваш код, укажу на проблемы в архитектуре, производительности и best practices'
      },
      {
        title: 'Подготовка к техническому собеседованию',
        description: 'Помогу подготовиться к интервью на позицию Middle/Senior Frontend Developer'
      },
      {
        title: 'Переход с Vue/Angular на React',
        description: 'Составлю план обучения и помогу избежать типичных ошибок при миграции'
      },
      {
        title: 'Карьерный рост от Middle к Senior',
        description: 'Обсудим hard и soft skills, необходимые для роста, составим план развития'
      },
      {
        title: 'Архитектура крупных React-приложений',
        description: 'Научу проектировать масштабируемые приложения, правильно организовывать state management'
      }
    ],
    reviewsList: [
      {
        id: 1,
        author: 'Иван Петров',
        role: 'Middle Frontend Developer',
        rating: 5,
        date: '2 марта 2026',
        text: 'Анна провела отличный code review моего проекта. Указала на проблемы с производительностью, которые я не замечал, и предложила конкретные решения. После сессии я переработал архитектуру и приложение стало работать в 2 раза быстрее. Рекомендую!',
        topic: 'Code Review'
      },
      {
        id: 2,
        author: 'Елена Сидорова',
        role: 'Junior Frontend Developer',
        rating: 5,
        date: '28 февраля 2026',
        text: 'Готовилась к собеседованию на позицию Middle. Анна помогла систематизировать знания, разобрала со мной типичные вопросы и провела mock interview. Благодаря её помощи я успешно прошла собеседование и получила оффер!',
        topic: 'Подготовка к собеседованию'
      },
      {
        id: 3,
        author: 'Максим Козлов',
        role: 'Senior Frontend Developer',
        rating: 5,
        date: '25 февраля 2026',
        text: 'Обсуждали архитектуру нового проекта. Анна помогла выбрать оптимальный стек технологий и предложила подход к организации кода, который отлично масштабируется. Очень ценю её экспертизу!',
        topic: 'Архитектура'
      },
      {
        id: 4,
        author: 'Дарья Волкова',
        role: 'Middle Frontend Developer',
        rating: 4,
        date: '20 февраля 2026',
        text: 'Полезная консультация по переходу на TypeScript. Анна объяснила advanced types и показала, как правильно типизировать сложные случаи. Единственное — хотелось бы больше времени для практики.',
        topic: 'TypeScript'
      }
    ]
  };

  const roleLabels = {
    mentor: 'Наставник',
    consultant: 'Консультант',
    coach: 'Тренер'
  };

  const roleColors = {
    mentor: 'from-red-600 to-rose-600',
    consultant: 'from-purple-600 to-pink-600',
    coach: 'from-orange-600 to-red-600'
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/marketplace')}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Вернуться к экспертам</span>
      </button>

      {/* Expert Header */}
      <div className="rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-8 text-white shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-3xl shadow-lg border-2 border-white/30">
            {expert.avatar}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{expert.name}</h1>
            <p className="text-red-100 text-lg mb-3">{expert.role}</p>
            <div className="flex flex-wrap items-center gap-4">
              <span className={`inline-block px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-white font-medium shadow-md`}>
                {roleLabels[expert.expertRole]}
              </span>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
                <span className="font-semibold">{expert.rating}</span>
                <span className="text-red-100">({expert.reviews} отзывов)</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="font-semibold">{expert.sessions}</span>
                <span className="text-red-100"> сессий проведено</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setShowBooking(true)}
              className="px-6 py-3 rounded-xl bg-white text-red-600 font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Записаться</span>
            </button>
            <button className="px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white font-medium hover:bg-white/30 transition-all flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <span>Написать</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Introduction */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">О себе</h2>
            <p className="text-slate-700 leading-relaxed">{expert.introduction}</p>
          </div>

          {/* Can Help With */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">С чем могу помочь</h2>
            <div className="space-y-3">
              {expert.canHelpWith.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-100 hover:border-rose-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-red-600 to-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-red-600" />
              Портфолио
            </h2>
            <div className="space-y-4">
              {expert.portfolio.map((project, index) => (
                <div key={index} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-slate-700 mb-3">{project.description}</p>
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 rounded-lg bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 text-xs font-medium">
                      {project.impact}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded-md bg-red-100 text-red-700 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cases */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-red-600" />
              Кейсы
            </h2>
            <div className="space-y-4">
              {expert.cases.map((caseItem, index) => (
                <div key={index} className="p-5 rounded-xl bg-gradient-to-br from-red-50 to-rose-50 border border-rose-100">
                  <h3 className="font-semibold text-slate-900 mb-3">{caseItem.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-3">{caseItem.story}</p>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium text-red-700">{caseItem.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Отзывы ({expert.reviewsList.length})
            </h2>
            <div className="space-y-4">
              {expert.reviewsList.map((review) => (
                <div key={review.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold text-sm">
                        {review.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{review.author}</p>
                        <p className="text-sm text-slate-600">{review.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-500">{review.date}</p>
                    </div>
                  </div>
                  <div className="mb-2">
                    <span className="inline-block px-2 py-1 rounded-md bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-xs font-medium">
                      {review.topic}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Availability & Slots */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-600" />
              Доступность
            </h2>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Уровень загрузки</span>
                <span className="text-sm font-semibold text-slate-900">{expert.workload}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    expert.workload > 80 ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                    expert.workload > 60 ? 'bg-gradient-to-r from-orange-500 to-yellow-500' :
                    'bg-gradient-to-r from-green-500 to-emerald-500'
                  }`}
                  style={{ width: `${expert.workload}%` }}
                ></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Ближайшие слоты</p>
              <div className="space-y-2">
                {expert.nextSlots.map((slot, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-lg"
                  >
                    <Calendar className="w-4 h-4 text-red-600" />
                    <span>{slot}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Навыки</h2>
            <div className="flex flex-wrap gap-2">
              {expert.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-2 rounded-lg bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Teaching Courses */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-red-600" />
              Ведет обучение
            </h2>
            <div className="space-y-3">
              {expert.teachingCourses.map((course) => (
                <div key={course.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-1">{course.title}</h3>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>{course.format} • {course.participants} участников</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Краткая информация</h2>
            <p className="text-sm text-slate-700">{expert.bio}</p>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          isOpen={showBooking}
          onClose={() => setShowBooking(false)}
          expertName={expert.name}
          expertRole={expert.role}
          expertAvatar={expert.avatar}
        />
      )}
    </div>
  );
}

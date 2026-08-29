import { useState } from "react";
import { Search, Star, MessageCircle, Calendar, Filter, X, Info } from "lucide-react";
import { Link } from "react-router";
import BookingModal from "../components/BookingModal";

type ExpertRole = 'mentor' | 'consultant' | 'coach';

interface Expert {
  id: number;
  name: string;
  role: string;
  expertRole: ExpertRole;
  avatar: string;
  rating: number;
  reviews: number;
  skills: string[];
  bio: string;
  sessions: number;
  price?: string;
}

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<ExpertRole | 'all'>('all');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [bookingExpert, setBookingExpert] = useState<Expert | null>(null);

  const allSkills = [
    'React', 'TypeScript', 'Node.js', 'Python', 'UX/UI Design',
    'Leadership', 'Agile', 'DevOps', 'Cloud Architecture', 'Data Science',
    'Product Management', 'Backend Development', 'Frontend Development'
  ];

  const experts: Expert[] = [
    {
      id: 1,
      name: 'Анна Смирнова',
      role: 'Senior Frontend Developer',
      expertRole: 'mentor',
      avatar: 'АС',
      rating: 4.9,
      reviews: 47,
      skills: ['React', 'TypeScript', 'Frontend Development'],
      bio: 'Помогаю разработчикам освоить современные frontend-технологии и best practices',
      sessions: 120
    },
    {
      id: 2,
      name: 'Дмитрий Петров',
      role: 'Lead Backend Developer',
      expertRole: 'consultant',
      avatar: 'ДП',
      rating: 4.8,
      reviews: 35,
      skills: ['Node.js', 'Python', 'Backend Development', 'Cloud Architecture'],
      bio: 'Консультирую по архитектуре микросервисов и оптимизации производительности',
      sessions: 89
    },
    {
      id: 3,
      name: 'Мария Иванова',
      role: 'UX/UI Lead Designer',
      expertRole: 'coach',
      avatar: 'МИ',
      rating: 5.0,
      reviews: 52,
      skills: ['UX/UI Design', 'Product Management'],
      bio: 'Провожу тренинги по созданию дизайн-систем и проектированию пользовательского опыта',
      sessions: 145
    },
    {
      id: 4,
      name: 'Алексей Козлов',
      role: 'DevOps Engineer',
      expertRole: 'mentor',
      avatar: 'АК',
      rating: 4.7,
      reviews: 28,
      skills: ['DevOps', 'Cloud Architecture', 'Backend Development'],
      bio: 'Обучаю практикам CI/CD и контейнеризации приложений',
      sessions: 67
    },
    {
      id: 5,
      name: 'Елена Волкова',
      role: 'Product Manager',
      expertRole: 'consultant',
      avatar: 'ЕВ',
      rating: 4.9,
      reviews: 41,
      skills: ['Product Management', 'Agile', 'Leadership'],
      bio: 'Консультирую по развитию продуктового мышления и управлению командами',
      sessions: 98
    },
    {
      id: 6,
      name: 'Сергей Морозов',
      role: 'Tech Lead',
      expertRole: 'coach',
      avatar: 'СМ',
      rating: 4.8,
      reviews: 39,
      skills: ['Leadership', 'Agile', 'TypeScript', 'React'],
      bio: 'Провожу тренинги по техническому лидерству и управлению проектами',
      sessions: 112
    },
  ];

  const roleLabels = {
    mentor: 'Наставник',
    consultant: 'Консультант',
    coach: 'Тренер',
    all: 'Все роли'
  };

  const roleDescriptions = {
    mentor: 'Регулярно помогает в развитии навыков на протяжении длительного времени',
    consultant: 'Дает разовые консультации по конкретным вопросам и задачам',
    coach: 'Проводит групповые тренинги и воркшопы для команд'
  };

  const roleColors = {
    mentor: 'from-blue-500 to-cyan-500',
    consultant: 'from-purple-500 to-pink-500',
    coach: 'from-orange-500 to-red-500',
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expert.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRole = selectedRole === 'all' || expert.expertRole === selectedRole;
    const matchesSkills = selectedSkills.length === 0 || 
                         selectedSkills.some(skill => expert.skills.includes(skill));
    return matchesSearch && matchesRole && matchesSkills;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Маркетплейс экспертов</h1>
        <p className="text-slate-600">Найдите наставника, консультанта или тренера для развития навыков</p>
      </div>

      {/* Role Descriptions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">Наставник</h3>
              <p className="text-xs text-red-700">{roleDescriptions.mentor}</p>
            </div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-purple-900 mb-1">Консультант</h3>
              <p className="text-xs text-rose-700">{roleDescriptions.consultant}</p>
            </div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-orange-900 mb-1">Тренер</h3>
              <p className="text-xs text-orange-700">{roleDescriptions.coach}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Поиск по имени или навыкам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-6 py-3 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 font-medium text-slate-700"
          >
            <Filter className="w-5 h-5" />
            <span>Фильтры</span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg p-6 space-y-4">
            {/* Role Filter */}
            <div>
              <p className="text-sm font-medium text-slate-700 mb-3">Роль эксперта</p>
              <div className="flex flex-wrap gap-2">
                {(['all', 'mentor', 'consultant', 'coach'] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`
                      px-4 py-2 rounded-lg font-medium text-sm transition-all
                      ${selectedRole === role
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }
                    `}
                  >
                    {roleLabels[role]}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Filter */}
            <div>
              <p className="text-sm font-medium text-slate-700 mb-3">Навыки</p>
              <div className="flex flex-wrap gap-2">
                {allSkills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`
                      px-4 py-2 rounded-lg font-medium text-sm transition-all
                      ${selectedSkills.includes(skill)
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }
                    `}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {(selectedRole !== 'all' || selectedSkills.length > 0) && (
              <button
                onClick={() => {
                  setSelectedRole('all');
                  setSelectedSkills([]);
                }}
                className="text-sm text-slate-600 hover:text-slate-900 flex items-center space-x-1"
              >
                <X className="w-4 h-4" />
                <span>Сбросить фильтры</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <p className="text-slate-600">
        Найдено экспертов: <span className="font-semibold text-slate-900">{filteredExperts.length}</span>
      </p>

      {/* Experts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperts.map((expert) => (
          <div
            key={expert.id}
            className="group rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105"
          >
            <Link
              to={`/marketplace/${expert.id}`}
              className="block p-6 pb-4"
            >
              {/* Expert Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {expert.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">{expert.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{expert.role}</p>
                  <span className={`inline-block px-3 py-1 rounded-lg bg-gradient-to-r ${roleColors[expert.expertRole]} text-white text-xs font-medium shadow-md`}>
                    {roleLabels[expert.expertRole]}
                  </span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-slate-900">{expert.rating}</span>
                </div>
                <span className="text-sm text-slate-600">({expert.reviews} отзывов)</span>
                <span className="text-sm text-slate-500">• {expert.sessions} сессий</span>
              </div>

              {/* Bio */}
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{expert.bio}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {expert.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-md bg-gradient-to-r from-red-100 to-rose-100 text-red-700 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Link>

            {/* Actions */}
            <div className="flex gap-2 px-6 pb-6">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  setBookingExpert(expert);
                }}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Записаться</span>
              </button>
              <button 
                onClick={(e) => e.preventDefault()}
                className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingExpert && (
        <BookingModal
          isOpen={!!bookingExpert}
          onClose={() => setBookingExpert(null)}
          expertName={bookingExpert.name}
          expertRole={bookingExpert.role}
          expertAvatar={bookingExpert.avatar}
        />
      )}

      {/* No Results */}
      {filteredExperts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-600 text-lg">Эксперты не найдены. Попробуйте изменить критерии поиска.</p>
        </div>
      )}
    </div>
  );
}
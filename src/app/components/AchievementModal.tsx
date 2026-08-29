import { X, Award, Calendar, Users } from "lucide-react";

interface AchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievement: {
    title: string;
    date: string;
    description: string;
    criteria: string[];
    icon: React.ComponentType<{ className?: string }>;
  } | null;
}

export default function AchievementModal({ isOpen, onClose, achievement }: AchievementModalProps) {
  if (!isOpen || !achievement) return null;

  const Icon = achievement.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg border-2 border-white/30">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-1">{achievement.title}</h2>
              <p className="text-red-100 text-sm flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Получено: {achievement.date}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Описание</h3>
            <p className="text-slate-700">{achievement.description}</p>
          </div>

          {/* Criteria */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Критерии получения</h3>
            <ul className="space-y-2">
              {achievement.criteria.map((criterion, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-700">{criterion}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="rounded-xl bg-gradient-to-r from-red-50 to-rose-50 p-4">
            <div className="flex items-center gap-2 text-red-700">
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium">
                Это достижение получили 23% сотрудников компании
              </span>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
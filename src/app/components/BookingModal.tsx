import { useState } from "react";
import { X, Calendar, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  expertName: string;
  expertRole: string;
  expertAvatar: string;
}

export default function BookingModal({ isOpen, onClose, expertName, expertRole, expertAvatar }: BookingModalProps) {
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [comment, setComment] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [showMessengerAlert, setShowMessengerAlert] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
      onClose();
      // Reset form
      setTopic("");
      setDate("");
      setTime("");
      setComment("");
    }, 2000);
  };

  const handleMessageClick = () => {
    setShowMessengerAlert(true);
    setTimeout(() => {
      setShowMessengerAlert(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/30">
              {expertAvatar}
            </div>
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-1">Запись к эксперту</h2>
              <p className="text-red-100">{expertName}</p>
              <p className="text-sm text-red-100">{expertRole}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Topic Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              С чем хотите обратиться? *
            </label>
            <select
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
            >
              <option value="">Выберите тему...</option>
              <option value="mentoring">Менторство / Наставничество</option>
              <option value="consultation">Консультация по проекту</option>
              <option value="code-review">Code Review</option>
              <option value="career">Карьерное развитие</option>
              <option value="skills">Развитие навыков</option>
              <option value="architecture">Архитектура и дизайн</option>
              <option value="other">Другое</option>
            </select>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Предполагаемая дата *
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Предполагаемое время *
              </label>
              <select
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
              >
                <option value="">Выберите время...</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
                <option value="18:00">18:00</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Описание запроса *
            </label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Например: 'Хочу разобрать архитектуру моего React-проекта. У меня проблемы с производительностью при большом количестве данных. Было бы здорово получить code review и рекомендации по оптимизации.'"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all resize-none"
            />
            <p className="text-xs text-slate-500 mt-1">Чем подробнее опишете задачу, тем лучше эксперт сможет подготовиться</p>
          </div>

          {/* Success Message */}
          {showMessage && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-sm font-medium text-green-700">
                Запрос успешно отправлен! Эксперт свяжется с вами в Telegram (или корпоративном чате) в течение 24 часов.
              </p>
            </div>
          )}

          {/* Messenger Alert */}
          {showMessengerAlert && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-200">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <p className="text-sm font-medium text-red-700">
                Вы будете перенаправлены во внутрикорпоративный мессенджер
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Отправить запрос</span>
            </button>
            <button
              type="button"
              onClick={handleMessageClick}
              className="px-6 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Написать</span>
            </button>
          </div>

          <p className="text-xs text-slate-500 text-center">
            * Обязательные поля
          </p>
        </form>
      </div>
    </div>
  );
}

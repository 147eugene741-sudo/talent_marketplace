import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  Home,
  Users,
  BookOpen,
  User,
  Star
} from "lucide-react";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const isProfilePage = location.pathname === '/profile';
  const isExpertPage = location.pathname === '/expert';

  const navigation = [
    { name: 'Главная', href: '/', icon: Home },
    { name: 'Эксперты', href: '/marketplace', icon: Users },
    { name: 'Обучение', href: '/learnings', icon: BookOpen },
    { name: 'Профиль', href: '/profile', icon: User },
    { name: 'Кабинет эксперта', href: '/expert', icon: Star },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 mr-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-lg">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-semibold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                TalentHub
              </h1>
            </div>
            <nav className="hidden md:flex space-x-1 flex-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors ${location.pathname === '/' ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                Главная
              </Link>
              <Link
                to="/marketplace"
                className={`px-4 py-2 rounded-lg transition-colors ${location.pathname.startsWith('/marketplace') ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                Эксперты
              </Link>
              <Link
                to="/learnings"
                className={`px-4 py-2 rounded-lg transition-colors ${location.pathname === '/learnings' ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                Обучение
              </Link>
            </nav>

            {/* Profile Switcher */}
            {(isProfilePage || isExpertPage) && (
              <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                <button
                  onClick={() => navigate('/profile')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isProfilePage
                      ? 'bg-white shadow-md'
                      : 'hover:bg-white/50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold text-sm">
                    АС
                  </div>
                  <span className={`text-sm font-medium ${isProfilePage ? 'text-slate-900' : 'text-slate-600'}`}>
                    Сотрудник
                  </span>
                </button>
                <button
                  onClick={() => navigate('/expert')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isExpertPage
                      ? 'bg-white shadow-md'
                      : 'hover:bg-white/50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold text-sm">
                    АС
                  </div>
                  <span className={`text-sm font-medium ${isExpertPage ? 'text-slate-900' : 'text-slate-600'}`}>
                    Эксперт
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 border-t border-white/20 shadow-lg">
        {/* Mobile Profile Switcher */}
        {(isProfilePage || isExpertPage) && (
          <div className="flex items-center justify-center gap-2 bg-slate-100 mx-4 mt-2 mb-1 rounded-xl p-1">
            <button
              onClick={() => navigate('/profile')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                isProfilePage
                  ? 'bg-white shadow-md'
                  : 'hover:bg-white/50'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold text-xs">
                АС
              </div>
              <span className={`text-xs font-medium ${isProfilePage ? 'text-slate-900' : 'text-slate-600'}`}>
                Сотрудник
              </span>
            </button>
            <button
              onClick={() => navigate('/expert')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                isExpertPage
                  ? 'bg-white shadow-md'
                  : 'hover:bg-white/50'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-semibold text-xs">
                АС
              </div>
              <span className={`text-xs font-medium ${isExpertPage ? 'text-slate-900' : 'text-slate-600'}`}>
                Эксперт
              </span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`
                  flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-200
                  ${active
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white'
                    : 'text-slate-600'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-1 font-medium">{item.name.split(' ')[0]}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
        <Outlet />
      </main>
    </div>
  );
}
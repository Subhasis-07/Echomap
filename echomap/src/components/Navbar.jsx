import { MapPin, Compass, BookOpen, Clock, PlusCircle, Info } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: MapPin },
  { id: 'explore', label: 'Explore Map', icon: Compass },
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'add', label: 'Add a Memory', icon: PlusCircle },
  { id: 'about', label: 'About', icon: Info },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <>
      {/* Desktop Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#D8CFE3] bg-[#24193B] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-left focus:outline-none focus:ring-2 focus:ring-[#D4A843] rounded"
          >
            <MapPin className="h-6 w-6 text-[#D4A843]" />
            <span className="text-xl font-bold tracking-wide">EchoMap</span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#D4A843] text-[#1F1B24]'
                      : 'text-[#EAE3F5] hover:bg-[#362657]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-30 flex md:hidden justify-around border-t border-[#D8CFE3] bg-[#24193B] py-2 text-[#FAF7F2]"
      >
        {NAV_ITEMS.filter((item) => ['explore', 'stories', 'add', 'timeline'].includes(item.id)).map(
          ({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-xs rounded ${
                  isActive ? 'text-[#D4A843] font-semibold' : 'text-[#DCD4EA]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label.replace(' Map', '').replace(' a Memory', '')}</span>
              </button>
            );
          }
        )}
      </nav>
    </>
  );
}
import { useState } from 'react';
import { Menu, RefreshCw, Wifi, WifiOff, X } from 'lucide-react';
import { HealthCheckResult } from '../types/housing';

interface HeaderProps {
  activeSection: 'home' | 'predictor' | 'about';
  health: HealthCheckResult;
  isCheckingHealth: boolean;
  onRefreshHealth: () => void;
  onNavigate: (section: 'home' | 'predictor' | 'about') => void;
}

const NAV_ITEMS: Array<{ id: 'home' | 'predictor' | 'about'; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'predictor', label: 'Predictor' },
  { id: 'about', label: 'About' },
];

export function Header({
  activeSection,
  health,
  isCheckingHealth,
  onRefreshHealth,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: 'home' | 'predictor' | 'about') => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  const statusLabel = isCheckingHealth
    ? 'Checking API'
    : health.state === 'connected'
      ? 'API Connected'
      : 'API Offline';

  const statusColorClass = isCheckingHealth
    ? 'text-slate-600'
    : health.state === 'connected'
      ? 'text-emerald-700'
      : 'text-rose-700';

  const statusButtonTitle = health.detail
    ? `${health.detail} Click to re-check.`
    : 'Click to check FastAPI backend health.';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-slate-900 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-md"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-teal-700"
          >
            <path
              d="M3.5 11.25L12 4L20.5 11.25V19.5C20.5 20.0523 20.0523 20.5 19.5 20.5H4.5C3.94772 20.5 3.5 20.0523 3.5 19.5V11.25Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 16L11 13.5L13.25 15.25L16.25 11.75"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-[17px]">
            California Home Insights
          </span>
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded ${
                  isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[19px] h-0.5 bg-teal-700 transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Real Backend Connection Indicator */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onRefreshHealth}
            disabled={isCheckingHealth}
            title={statusButtonTitle}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:border-slate-300 hover:bg-slate-100 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            {isCheckingHealth ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-slate-500" aria-hidden="true" />
            ) : health.state === 'connected' ? (
              <Wifi className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            ) : (
              <WifiOff className="h-3.5 w-3.5 text-rose-700" aria-hidden="true" />
            )}
            <span className={statusColorClass}>{statusLabel}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          <button
            type="button"
            onClick={onRefreshHealth}
            disabled={isCheckingHealth}
            aria-label={`${statusLabel}. Tap to refresh backend status`}
            title={statusButtonTitle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {isCheckingHealth ? (
              <RefreshCw className="h-4 w-4 animate-spin text-slate-500" aria-hidden="true" />
            ) : health.state === 'connected' ? (
              <Wifi className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <WifiOff className="h-4 w-4 text-rose-700" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1 px-4 py-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 border-t border-slate-100 pt-3 px-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className={`font-medium ${statusColorClass}`}>{statusLabel}</span>
                <span className="text-slate-500">Checked {health.checkedAt}</span>
              </div>
              {health.detail && (
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{health.detail}</p>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

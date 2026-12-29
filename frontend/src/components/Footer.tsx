interface FooterProps {
  onNavigate: (section: 'home' | 'predictor' | 'about') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-slate-900">
            California Home Insights
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Historical neighborhood housing valuation interface connected to a FastAPI Random Forest
            model.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-6 text-xs font-medium text-slate-600">
          {(['home', 'predictor', 'about'] as const).map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(section);
              }}
              className="capitalize transition-colors hover:text-slate-900 whitespace-nowrap"
            >
              {section}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

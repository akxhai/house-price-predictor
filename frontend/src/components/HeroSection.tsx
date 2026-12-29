import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Home } from 'lucide-react';

interface HeroSectionProps {
  apiBaseUrl: string;
  onStartEstimate: () => void;
  onOpenAbout: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_california_home_1798527969344.jpg';

export function HeroSection({ apiBaseUrl, onStartEstimate, onOpenAbout }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-teal-700">
              California Housing Analytics
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="text-slate-600">Random Forest Valuation</span>
            </p>

            <h1
              className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Understand California Housing Values.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore estimated median house values using machine learning and historical
              California housing data. Submit eight neighborhood-level statistics to receive a
              live valuation from the connected FastAPI model.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartEstimate}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <span>Estimate House Value</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-slate-700 transition-colors hover:text-teal-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-md"
              >
                <span>Methodology &amp; API</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full lg:min-h-[360px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Modern coastal California hillside home overlooking rolling hills and the Pacific Ocean"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/40 to-slate-200 p-8 text-center">
                  <Home className="h-12 w-12 text-teal-700/70" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-slate-800">
                    California Residential Analytics
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Neighborhood-level housing valuation workspace
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Scope Reference Row */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 md:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Model Inputs</p>
            <p className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
              8 Census Features
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Estimator Type</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-900">
              Random Forest Regressor
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Geographic Scope</p>
            <p className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
              32°–42°N, -125°–-114°
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Inference Source</p>
            <p
              className="mt-1 truncate font-mono text-sm font-medium text-slate-900"
              title={apiBaseUrl}
            >
              {apiBaseUrl}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { FEATURE_LIST } from '../constants/features';

interface AboutSectionProps {
  apiBaseUrl: string;
}

const ABOUT_IMAGE_PATH = '/src/assets/images/about_california_neighborhood_1798527970209.jpg';

export function AboutSection({ apiBaseUrl }: AboutSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-[2.125rem]"
              style={{ textWrap: 'balance' }}
            >
              About the California Housing Model
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              California Home Insights connects directly to an existing Random Forest regression
              model hosted via FastAPI. Every estimate displayed in this interface is computed live
              by the backend service—no values are simulated, mocked, or cached locally as fallback
              predictions.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              The underlying features follow the structure of historical California census block
              group housing data. Each input summarizes an entire neighborhood (typically 600 to
              3,000 residents) rather than an individual home’s square footage, condition, or
              current market listing details.
            </p>

            {/* Key Facts Row */}
            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-500">Target Output Scale</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  Raw <span className="font-mono">predicted_value</span> represents median house
                  value in $100,000 USD increments.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Intended Use</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  Analytical exploration of historical neighborhood patterns—not formal mortgage or
                  property appraisals.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full">
              {!imageError ? (
                <img
                  src={ABOUT_IMAGE_PATH}
                  alt="Aerial view of a tree-lined residential neighborhood in California foothills"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50/40 p-8 text-center">
                  <MapPin className="h-10 w-10 text-teal-700/70" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-slate-800">
                    California Census Block Groups
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature Reference Table */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Required Model Features
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Exact JSON keys, units, and client-side validation constraints expected by the
              prediction endpoint.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-600">
                  <th className="py-3 pl-5 pr-4">Field Name</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Unit</th>
                  <th className="py-3 pl-4 pr-5">Constraint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {FEATURE_LIST.map((feature) => (
                  <tr key={feature.key}>
                    <td className="py-3 pl-5 pr-4 font-mono text-xs font-semibold text-teal-800 whitespace-nowrap">
                      {feature.key}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{feature.description}</td>
                    <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">
                      {feature.unit}
                    </td>
                    <td className="py-3 pl-4 pr-5 font-mono text-xs text-slate-600 whitespace-nowrap">
                      {feature.key === 'Latitude'
                        ? '32 to 42'
                        : feature.key === 'Longitude'
                          ? '-125 to -114'
                          : '> 0'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live API Integration Reference */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-slate-500">Health Endpoint</p>
            <p className="mt-1.5 font-mono text-sm text-slate-900 break-all">
              GET {apiBaseUrl}/health
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Used to check backend availability and power the header connection indicator.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Prediction Endpoint</p>
            <p className="mt-1.5 font-mono text-sm text-slate-900 break-all">
              POST {apiBaseUrl}/api/v1/predict
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Accepts the 8 numeric neighborhood features and returns{' '}
              <span className="font-mono">predicted_value</span>,{' '}
              <span className="font-mono">predicted_price_usd</span>, and{' '}
              <span className="font-mono">currency</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

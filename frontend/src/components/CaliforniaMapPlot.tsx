import { CALIFORNIA_OUTLINE, CALIFORNIA_REFERENCE_CITIES } from '../constants/features';

interface CaliforniaMapPlotProps {
  coordinates: { lat: number; lon: number } | null;
  label?: string;
}

const LON_MIN = -125.0;
const LON_MAX = -114.0;
const LAT_MIN = 32.0;
const LAT_MAX = 42.3;

const SVG_WIDTH = 360;
const SVG_HEIGHT = 280;
const PADDING_X = 36;
const PADDING_Y = 24;

function project(lon: number, lat: number): { x: number; y: number } {
  const usableW = SVG_WIDTH - PADDING_X * 2;
  const usableH = SVG_HEIGHT - PADDING_Y * 2;
  const x = PADDING_X + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * usableW;
  const y = PADDING_Y + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * usableH;
  return { x, y };
}

export function CaliforniaMapPlot({ coordinates, label = 'Selected coordinate' }: CaliforniaMapPlotProps) {
  const pathData = CALIFORNIA_OUTLINE.map(([lon, lat], idx) => {
    const { x, y } = project(lon, lat);
    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ') + ' Z';

  const latTicks = [34, 36, 38, 40, 42];
  const lonTicks = [-124, -122, -120, -118, -116, -114];

  const activePoint = coordinates ? project(coordinates.lon, coordinates.lat) : null;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="font-display text-sm font-semibold text-slate-900">
          California Coordinate Context
        </h4>
        {coordinates ? (
          <span className="font-mono text-xs text-teal-800 tabular-nums">
            {coordinates.lat.toFixed(2)}°N, {Math.abs(coordinates.lon).toFixed(2)}°W
          </span>
        ) : (
          <span className="text-xs text-slate-500">Enter Latitude &amp; Longitude</span>
        )}
      </div>

      <div className="mt-3 overflow-hidden rounded-lg bg-slate-50 p-2">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="h-auto w-full"
          role="img"
          aria-label={
            coordinates
              ? `California coordinate plot showing point at latitude ${coordinates.lat}, longitude ${coordinates.lon}`
              : 'California coordinate plot showing major reference cities'
          }
        >
          {/* Horizontal grid lines */}
          {latTicks.map((lat) => {
            const { y } = project(LON_MIN, lat);
            return (
              <g key={`lat-${lat}`}>
                <line
                  x1={PADDING_X}
                  x2={SVG_WIDTH - PADDING_X}
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={PADDING_X - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="9"
                  className="fill-slate-400 font-mono"
                >
                  {lat}°
                </text>
              </g>
            );
          })}

          {/* Vertical grid lines */}
          {lonTicks.map((lon) => {
            const { x } = project(lon, LAT_MIN);
            return (
              <g key={`lon-${lon}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={PADDING_Y}
                  y2={SVG_HEIGHT - PADDING_Y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={SVG_HEIGHT - 8}
                  textAnchor="middle"
                  fontSize="9"
                  className="fill-slate-400 font-mono"
                >
                  {lon}°
                </text>
              </g>
            );
          })}

          {/* California simplified outline */}
          <path
            d={pathData}
            fill="#f1f5f9"
            stroke="#94a3b8"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Reference cities */}
          {CALIFORNIA_REFERENCE_CITIES.map((city) => {
            const { x, y } = project(city.lon, city.lat);
            const labelOffset =
              city.name === 'San Francisco'
                ? { dx: -6, dy: -6, anchor: 'end' as const }
                : city.name === 'San Jose'
                  ? { dx: 6, dy: 8, anchor: 'start' as const }
                  : city.name === 'Sacramento'
                    ? { dx: 6, dy: 3, anchor: 'start' as const }
                    : city.name === 'Los Angeles'
                      ? { dx: -6, dy: 10, anchor: 'end' as const }
                      : { dx: 6, dy: 3, anchor: 'start' as const };

            return (
              <g key={city.name}>
                <circle cx={x} cy={y} r="2.75" fill="#64748b" />
                <text
                  x={x + labelOffset.dx}
                  y={y + labelOffset.dy}
                  textAnchor={labelOffset.anchor}
                  fontSize="8.5"
                  className="fill-slate-600"
                >
                  {city.name}
                </text>
              </g>
            );
          })}

          {/* Active submitted/preview coordinate */}
          {activePoint && (
            <g>
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="10"
                fill="#0f766e"
                fillOpacity="0.16"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="4.5"
                fill="#0f766e"
                stroke="#ffffff"
                strokeWidth="1.75"
              />
            </g>
          )}
        </svg>
      </div>

      <p className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
        <span>Reference cities plotted in WGS84 coordinates</span>
        {coordinates && <span className="font-medium text-teal-800">{label}</span>}
      </p>
    </div>
  );
}

import React from 'react';

interface TastingProfile {
  sweetness: number;
  acidity: number;
  body: number;
  aroma: number;
  roast: number;
}

interface TastingProfileRadarProps {
  profile: TastingProfile;
  roastLabel: string;
}

export default function TastingProfileRadar({ profile, roastLabel }: TastingProfileRadarProps) {
  const parameters = [
    { label: 'Sweetness', value: profile.sweetness, color: 'bg-amber-500', fill: '#f59e0b', desc: 'Mucilage sugar level' },
    { label: 'Acidity', value: profile.acidity, color: 'bg-orange-500', fill: '#f97316', desc: 'Fruit brightness' },
    { label: 'Body', value: profile.body, color: 'bg-stone-600', fill: '#57534e', desc: 'Mouthfeel heaviness' },
    { label: 'Aroma', value: profile.aroma, color: 'bg-rose-500', fill: '#f43f5e', desc: 'Dry & wet fragrance' },
    { label: 'Roast Depth', value: profile.roast, color: 'bg-amber-950', fill: '#451a03', desc: 'Roast intensity' },
  ];

  return (
    <div className="bg-stone-50/50 border border-stone-100 p-4 rounded-xl" id="tasting-profile-radar-widget">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold text-stone-700 uppercase tracking-wider font-mono">Sensory Spectrum</h4>
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
          roastLabel === 'Light' ? 'bg-amber-100 text-amber-800' :
          roastLabel === 'Medium' ? 'bg-orange-100 text-orange-800' :
          'bg-stone-800 text-stone-100'
        }`}>
          {roastLabel} Roast
        </span>
      </div>

      <div className="space-y-2.5">
        {parameters.map((param) => {
          const percentage = (param.value / 5) * 100;
          return (
            <div key={param.label} className="text-xs">
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-semibold text-stone-800">{param.label}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-stone-400 font-mono">{param.desc}</span>
                  <span className="font-mono text-stone-800 font-bold">{param.value}/5</span>
                </div>
              </div>
              
              {/* Custom micro-bar layout */}
              <div className="h-2 w-full bg-stone-200/50 rounded-full overflow-hidden flex gap-0.5 p-0.5">
                {[1, 2, 3, 4, 5].map((segment) => (
                  <div
                    key={segment}
                    className={`h-full flex-1 rounded-sm transition-all duration-500 ${
                      segment <= param.value ? param.color : 'bg-stone-200/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 pt-2.5 border-t border-stone-200/40 grid grid-cols-2 gap-2 text-[10px] text-stone-500 font-mono">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          <span>1-2: Subtle Presence</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
          <span>3-4: Intense Balance</span>
        </div>
        <div className="col-span-2 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-stone-600"></span>
          <span>5: Dominate Origin Character</span>
        </div>
      </div>
    </div>
  );
}

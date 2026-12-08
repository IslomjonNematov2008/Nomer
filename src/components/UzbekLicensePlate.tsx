import type { PersonType } from '../types/auction';

interface UzbekLicensePlateProps {
  region: string;
  personType: PersonType;
  firstLetter: string;
  digits: string;
  tailLetters: string;
  size?: 'sm' | 'md' | 'lg';
}

export function UzbekLicensePlate({
  region,
  personType,
  firstLetter,
  digits,
  tailLetters,
  size = 'md',
}: UzbekLicensePlateProps) {
  const dimensions =
    size === 'lg'
      ? 'max-w-[440px] h-[96px] sm:h-[108px] rounded-[10px]'
      : size === 'sm'
        ? 'max-w-[270px] h-[60px] rounded-[7px]'
        : 'max-w-[340px] h-[76px] rounded-[8px]';

  const regionText =
    size === 'lg'
      ? 'text-[30px] sm:text-[36px]'
      : size === 'sm'
        ? 'text-[19px]'
        : 'text-[24px]';

  const digitText =
    size === 'lg'
      ? 'text-[38px] sm:text-[46px]'
      : size === 'sm'
        ? 'text-[23px]'
        : 'text-[30px]';

  const letterText =
    size === 'lg'
      ? 'text-[32px] sm:text-[38px]'
      : size === 'sm'
        ? 'text-[19px]'
        : 'text-[25px]';

  const uzText =
    size === 'lg'
      ? 'text-[14px]'
      : size === 'sm'
        ? 'text-[9px]'
        : 'text-[11px]';

  return (
    <div
      className={`w-full ${dimensions} bg-gradient-to-b from-white via-[#F8FAFC] to-[#ECEFF3] border-[2.5px] border-slate-900 shadow-[0_6px_18px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] flex items-stretch overflow-hidden select-none relative`}
      aria-label={`Avtoraqam ${region} ${firstLetter} ${digits} ${tailLetters}`}
    >
      {/* Bolt cap left */}
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-slate-300 border border-slate-400/70 absolute left-2 top-1/2 -translate-y-1/2 opacity-70"
      />
      {/* Bolt cap right */}
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-slate-300 border border-slate-400/70 absolute right-2 top-1/2 -translate-y-1/2 opacity-70"
      />

      {/* Region Compartment */}
      <div className="w-[21%] border-r-[2px] border-slate-900 flex items-center justify-center pl-1.5">
        <span
          className={`font-display font-extrabold tracking-tight text-slate-950 leading-none tabular-nums ${regionText}`}
        >
          {region || '01'}
        </span>
      </div>

      {/* Main Number & Letters */}
      <div className="flex-1 flex items-center justify-center gap-2 sm:gap-2.5 px-2">
        {personType === 'jismoniy' ? (
          <>
            <span
              className={`font-display font-extrabold text-slate-950 leading-none uppercase ${letterText}`}
            >
              {firstLetter || 'A'}
            </span>
            <span
              className={`font-mono font-bold tracking-[0.06em] text-slate-950 leading-none tabular-nums ${digitText}`}
            >
              {digits || '777'}
            </span>
            <span
              className={`font-display font-extrabold tracking-[0.04em] text-slate-950 leading-none uppercase ${letterText}`}
            >
              {tailLetters || 'AA'}
            </span>
          </>
        ) : (
          <>
            <span
              className={`font-mono font-bold tracking-[0.06em] text-slate-950 leading-none tabular-nums ${digitText}`}
            >
              {digits || '777'}
            </span>
            <span
              className={`font-display font-extrabold tracking-[0.04em] text-slate-950 leading-none uppercase ${letterText}`}
            >
              {tailLetters || 'AAA'}
            </span>
          </>
        )}
      </div>

      {/* UZ Flag & Code Compartment */}
      <div className="w-[15%] flex flex-col items-center justify-center gap-1 pr-2">
        {/* Uzbekistan Flag SVG */}
        <svg
          viewBox="0 0 30 18"
          className={size === 'lg' ? 'w-7 h-4' : size === 'sm' ? 'w-4 h-2.5' : 'w-5 h-3'}
          aria-hidden="true"
        >
          <rect width="30" height="5.5" y="0" fill="#0099B5" />
          <rect width="30" height="0.8" y="5.5" fill="#CE1126" />
          <rect width="30" height="5.4" y="6.3" fill="#FFFFFF" />
          <rect width="30" height="0.8" y="11.7" fill="#CE1126" />
          <rect width="30" height="5.5" y="12.5" fill="#1EB53A" />
          <circle cx="4.5" cy="2.75" r="1.4" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.75" r="1.15" fill="#0099B5" />
        </svg>
        <span
          className={`font-display font-extrabold tracking-wider text-[#0F4C81] leading-none ${uzText}`}
        >
          UZ
        </span>
      </div>
    </div>
  );
}

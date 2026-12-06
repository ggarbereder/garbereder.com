import { portraitSrc } from './portrait-sources';

export default function Portrait() {
  return (
    <div class="portrait-hud group relative rounded-full transition-transform duration-300 hover:scale-105">
      <img
        src={portraitSrc}
        width="400"
        height="400"
        alt="Illustrated portrait of Gerrit Garbereder"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="block rounded-full border-cyan-400/70 border-4 w-64 lg:w-64 xl:w-80 2xl:w-[400px] h-64 lg:h-64 xl:h-80 2xl:h-[400px] shadow-2xl shadow-cyan-950/60 transition duration-300 group-hover:border-orange-500 group-hover:shadow-orange-500/30"
        id="portrait"
      />
    </div>
  );
}

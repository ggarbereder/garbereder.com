import { avifSrcset, webpSrcset, webpSrc, sizes } from './portrait-sources';

export default function Portrait() {
  return (
    <picture class="portrait-hud group relative block rounded-full transition-transform duration-300 hover:scale-105">
      <source type="image/avif" srcset={avifSrcset} sizes={sizes} />
      <img
        src={webpSrc}
        srcset={webpSrcset}
        sizes={sizes}
        width="400"
        height="400"
        alt="Sci-fi style portrait of Gerrit Garbereder"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="block rounded-full border-cyan-400/70 border-4 w-64 lg:w-64 xl:w-80 2xl:w-[400px] h-64 lg:h-64 xl:h-80 2xl:h-[400px] shadow-2xl shadow-cyan-950/60 transition duration-300 group-hover:border-orange-500 group-hover:shadow-orange-500/30"
        id="portrait"
      />
    </picture>
  );
}

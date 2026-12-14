"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { VIDEOS, type Video } from "@/lib/clientes-videos";

function embedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

function VideoCard({ video: base, index }: { video: Video; index: number }) {
  const { t, language } = useLanguage();
  const en = language === "en";
  const video = {
    ...base,
    titulo: (en && base.tituloEn) || base.titulo,
    descripcion: (en && base.descripcionEn) || base.descripcion,
    url: (en && base.urlEn) || base.url,
    miniatura: (en && base.miniaturaEn) || base.miniatura,
  };
  const embed = video.url ? embedUrl(video.url) : null;
  const isMp4 = !!video.url && /\.mp4(\?.*)?$/i.test(video.url);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video w-full bg-[#1A1A2E]">
        {embed ? (
          <iframe
            src={embed}
            title={video.titulo}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : isMp4 ? (
          <video
            key={video.url}
            src={video.url}
            poster={video.miniatura}
            controls
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A1A2E] to-boticPurple text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40">
              <Play className="h-6 w-6 fill-current" aria-hidden />
            </span>
            <span className="text-sm text-white/80">{t("clientesVideos.videoPlaceholder")}</span>
          </div>
        )}
        {video.esEjemplo && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-amber-950">
            {t("clientesVideos.exampleBadge")}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900">{video.titulo}</h3>
        {video.descripcion && <p className="mt-1 text-sm text-slate-600">{video.descripcion}</p>}
      </div>
    </motion.article>
  );
}

export default function ClientesVideos() {
  const { t } = useLanguage();
  if (VIDEOS.length === 0) return null;

  return (
    <section id="videos" className="scroll-mt-20 bg-slate-50 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
            {t("clientesVideos.videosTitle")}
          </h2>
        </motion.div>

        {VIDEOS.length > 0 && (
          <div
            className={
              VIDEOS.length === 1
                ? "mx-auto mt-10 max-w-4xl"
                : "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            }
          >
            {VIDEOS.map((video, i) => (
              <VideoCard key={`${video.titulo}-${i}`} video={video} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

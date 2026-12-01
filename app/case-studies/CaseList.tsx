import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { caseStudies } from "./data";
import CaseVisual from "./CaseVisual";

export default function CaseList() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
      {/* Cards */}
      <div className="space-y-6">
        {caseStudies.map((c) => (
          <article
            key={c.slug}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-shadow hover:shadow-lg hover:shadow-blue-600/5"
          >
            <div className={`relative ${c.imageFit === "cover" ? "aspect-[1891/817]" : "aspect-[16/10]"} md:aspect-auto md:min-h-[260px] bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-50`}>
              <CaseVisual c={c} className={c.imageFit === "cover" ? "object-cover object-top" : "object-contain p-6"} />
            </div>

            <div className="p-5 sm:p-7 flex flex-col">
              <span className={`self-start text-[11px] font-semibold px-2.5 py-1 rounded-full border ${c.tagColor}`}>
                {c.tag}
              </span>
              <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900 leading-snug">{c.title}</h3>
              <p className="mt-2 text-[13px] sm:text-sm text-slate-500 leading-relaxed">{c.description}</p>

              {c.metrics.length > 0 && (
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {c.metrics.slice(0, 4).map((m) => (
                    <div key={m.label}>
                      <div className="text-xl sm:text-2xl font-extrabold text-blue-600">{m.value}</div>
                      <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-5">
                <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
                  {c.duration && (
                    <div className="flex items-center gap-2 text-slate-500 whitespace-nowrap">
                      <Clock size={14} className="text-slate-400" />
                      <span>Duration</span>
                      <span className="font-semibold text-slate-800">{c.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-slate-500 min-w-0 max-w-full">
                    <Layers size={14} className="text-slate-400 flex-shrink-0" />
                    <span>Services</span>
                    <span className="font-semibold text-slate-800 truncate">{c.services}</span>
                  </div>
                  <Link
                    href={c.fullStoryHref ?? `/case-studies/${c.slug}`}
                    className="ml-auto whitespace-nowrap inline-flex items-center gap-1 text-blue-600 font-semibold text-[13px] hover:gap-2 transition-all"
                  >
                    View Case Study <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

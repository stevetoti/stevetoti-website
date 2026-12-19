import OnlineBusinessWorkbook from "@/components/OnlineBusinessWorkbook";
import YouTubeLessonPlayer from "@/components/YouTubeLessonPlayer";
import VideoGuideSignup from "@/components/VideoGuideSignup";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { episodes } from "@/lib/video-library";
import { getPublishedTools } from "@/lib/affiliate-tools";
const workbookLessons = new Set([
  "digiassist-online-store",
  "claude-website-copy",
  "digiassist-website-build",
  "elementor-homepage-build",
  "give-every-video-a-useful-next-step",
  "customer-questions-faq-video",
]);

export const revalidate = 60;
export function generateStaticParams() { return episodes.map(e => ({slug:e.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> { const {slug}=await params; const e=episodes.find(e=>e.slug===slug); return e ? {title:`${e.title} | Steve Toti`,description:e.summary,alternates:{canonical:`/videos/${slug}`},openGraph:{images:[e.image]}} : {}; }
export default async function EpisodePage({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const e=episodes.find(e=>e.slug===slug); if(!e) notFound(); const tools=(await getPublishedTools()).filter(t=>e.tools.includes(t.slug)); return <div className="pt-32 pb-24"><article className="max-w-5xl mx-auto px-4 sm:px-6"><Link href="/videos" className="text-vibrantorange">← All video lessons</Link><p className="mt-8 text-sm uppercase tracking-widest text-vibrantorange">{e.channel} · {e.duration}</p><h1 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">{e.title}</h1><p className="text-lg text-gray-400 mt-6">{e.summary}</p>{e.youtubeId && <YouTubeLessonPlayer videoId={e.youtubeId} title={e.title} image={e.image} />}{e.youtubeId && <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-gray-400">Watch here, or open the lesson on YouTube.</p><a href={`https://www.youtube.com/watch?v=${e.youtubeId}`} target="_blank" rel="noopener noreferrer" className="btn-secondary shrink-0 text-center">Watch on YouTube ↗</a></div>}<VideoGuideSignup slug={e.slug} /><p className="text-sm text-gray-400 mt-6">{e.note}</p>
    {workbookLessons.has(e.slug) && (
      <div className="mt-10"><OnlineBusinessWorkbook placement={`videos-${e.slug}`} /></div>
    )}
    <section className="mt-12"><h2 className="text-2xl font-bold">Follow the steps</h2><ol className="mt-6 space-y-6">{e.steps.map(([title,text],i)=><li key={title} className="border-l-2 border-vibrantorange/50 pl-5"><h3 className="font-semibold text-lg">{i+1}. {title}</h3><p className="text-gray-400 mt-2 leading-relaxed">{text}</p></li>)}</ol></section><section className="mt-12"><h2 className="text-2xl font-bold">Jump to a chapter</h2><ul className="mt-5 grid sm:grid-cols-2 gap-3">{e.chapters.map(([time,label])=><li key={time}>{e.youtubeId ? <a className="text-gray-300 hover:text-vibrantorange" href={`https://www.youtube.com/watch?v=${e.youtubeId}&t=${time.split(":").reduce((n,v)=>n*60+Number(v),0)}`}><span className="text-vibrantorange mr-3">{time}</span>{label}</a> : <span>{time} {label}</span>}</li>)}</ul></section><section className="mt-12 p-6 rounded-2xl border border-white/10"><h2 className="text-2xl font-bold">Tools used in this lesson</h2><p className="text-gray-400 mt-3">Some tool links may earn Steve a commission at no extra cost to you.</p><div className="flex flex-wrap gap-4 mt-5">{tools.map(t=><a key={t.id} href={`/go/${t.slug}`} target="_blank" rel="sponsored nofollow noopener" className="btn-secondary">{t.name} ↗</a>)}<Link href="/tools" className="text-vibrantorange py-3">Explore the tools directory →</Link></div></section><section className="mt-12"><h2 className="text-2xl font-bold">Want help applying this?</h2><p className="text-gray-400 mt-3">Explore hands-on training for teams and individuals, or chat with Toti, Steve’s Digital Assistant.</p><Link href="/training" className="btn-primary inline-block mt-6">Explore training</Link></section><p className="mt-10 text-xs text-gray-500">Presented by Toti — Steve’s Digital Assistant. AI-assisted studio performance and authorised voice. Guide version: {e.guideVersion || "5 October 2026"}.</p></article></div>; }

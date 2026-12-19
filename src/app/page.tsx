import OnlineBusinessWorkbook from "@/components/OnlineBusinessWorkbook";
import Hero from "@/components/Hero";
import AwardShowcase from "@/components/AwardShowcase";
import MeetToti from "@/components/MeetToti";
import ServicesOverview from "@/components/ServicesOverview";
import AboutPreview from "@/components/AboutPreview";
import Testimonials from "@/components/Testimonials";
import YouTubeFeed from "@/components/YouTubeFeed";
import Newsletter from "@/components/Newsletter";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <OnlineBusinessWorkbook placement="home" />
      </div>
      <AwardShowcase />
      <MeetToti />
      <ServicesOverview />
      <AboutPreview />
      <Testimonials />
      <YouTubeFeed />
      <Newsletter />
      <CTASection />
    </>
  );
}

import Head from "next/head";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Speakers } from "@/components/sections/Speakers";
import { Topics } from "@/components/sections/Topics";
import { Audience } from "@/components/sections/Audience";
import { TeamSection } from "@/components/sections/TeamSection";
import { EventDetails } from "@/components/sections/EventDetails";
import { SeatCounter } from "@/components/sections/SeatCounter";
import { RegistrationSection } from "@/components/sections/RegistrationSection";
import { dictionaries } from "@/lib/i18n/dictionaries";

export default function LandingPage() {
  return (
    <>
      <Head>
        <title>{dictionaries.en.meta.title}</title>
        <meta name="description" content={dictionaries.en.meta.description} />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <Speakers />
        <Topics />
        <Audience />
        <TeamSection />
        <EventDetails />
        <SeatCounter />
        <RegistrationSection />
      </main>
      <Footer />
    </>
  );
}

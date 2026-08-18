import Head from "next/head";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RegisterIntro } from "@/components/register/RegisterIntro";
import { RegistrationForm } from "@/components/register/RegistrationForm";
import { dictionaries } from "@/lib/i18n/dictionaries";

export default function RegisterPage() {
  return (
    <>
      <Head>
        <title>{dictionaries.en.meta.registerTitle}</title>
        <meta
          name="description"
          content={dictionaries.en.meta.registerDescription}
        />
      </Head>
      <Navbar />
      <main className="relative overflow-hidden bg-navy px-5 pt-32 pb-24 sm:px-8 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-navy to-navy-800"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-[360px] w-[360px] rounded-full bg-red/10 blur-[120px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-10 select-none font-display text-[16rem] font-black leading-none text-white/[0.04]"
        >
          20
        </span>
        <div className="relative mx-auto max-w-2xl">
          <RegisterIntro />
          <div className="mt-10">
            <RegistrationForm theme="dark" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Hero from "@/components/Hero";
import Gate from "@/components/Gate";
import TabletContainer from "@/components/TabletContainer";
import ProcessScreen from "@/components/ProcessScreen";
import ServicesScreen from "@/components/ServicesScreen";

export default function Home() {
  return (
    <main>
      <Hero />
      <Gate />
      <TabletContainer id="aldea-tablet">
        <ProcessScreen />
        <ServicesScreen />
        <div
          id="sectores"
          className="flex h-full w-full flex-col justify-between"
        >
          <span className="section-label text-moss">V · Los Oficios</span>
          <div className="max-w-[640px]">
            <h2 className="font-display text-stone">Sectores</h2>
            <p className="mt-6 font-sans text-base font-light leading-[1.75] text-stone/70">
              Donde hemos estado: educación, administración, retail, real
              estate, comunicación, marketing.
            </p>
          </div>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.4em] text-stone/40">
            Sigue el camino
          </span>
        </div>
      </TabletContainer>
    </main>
  );
}

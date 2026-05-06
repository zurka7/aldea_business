import Hero from "@/components/Hero";
import Gate from "@/components/Gate";
import TabletContainer from "@/components/TabletContainer";

const PLACEHOLDERS = [
  {
    id: "proceso",
    roman: "III",
    label: "El Camino",
    title: "Proceso",
    body: "Cinco paradas en el camino. Las tres primeras son gratuitas — porque sin entender, no hay solución.",
  },
  {
    id: "soluciones",
    roman: "IV",
    label: "La Plaza",
    title: "Soluciones",
    body: "Seis oficios reunidos en la plaza del pueblo. IA, blockchain, software a medida.",
  },
  {
    id: "sectores",
    roman: "V",
    label: "Los Oficios",
    title: "Sectores",
    body: "Donde hemos estado: educación, administración, retail, real estate, comunicación, marketing.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <Gate />
      <TabletContainer id="aldea-tablet">
        {PLACEHOLDERS.map((p) => (
          <div
            key={p.id}
            id={p.id}
            className="flex h-full w-full flex-col justify-between"
          >
            <span className="section-label text-moss">
              {p.roman} · {p.label}
            </span>
            <div className="max-w-[640px]">
              <h2 className="font-display text-stone">{p.title}</h2>
              <p className="mt-6 font-sans text-base font-light leading-[1.75] text-stone/70">
                {p.body}
              </p>
            </div>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.4em] text-stone/40">
              Sigue el camino
            </span>
          </div>
        ))}
      </TabletContainer>
    </main>
  );
}

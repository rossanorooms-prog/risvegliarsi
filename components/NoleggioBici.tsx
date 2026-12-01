import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";

const MESSAGGIO_BICI =
  "Ciao! Vorrei informazioni sul noleggio delle e-bike a Risvegliarsi (disponibilità e tariffe).";

const puntiForza = [
  {
    titolo: "Pedalata assistita",
    testo: "Le salite di montagna diventano una passeggiata: il motore ti accompagna, tu ti godi il panorama.",
  },
  {
    titolo: "Ruote larghe, massima stabilità",
    testo: "Fat bike sicure su asfalto, ciottolato e sterrato, con luci e portapacchi per lo zaino.",
  },
  {
    titolo: "Partenza dalla porta di casa",
    testo: "Ritiro e riconsegna direttamente in struttura, senza spostamenti né pensieri.",
  },
];

export default function NoleggioBici({ sfondo = true }: { sfondo?: boolean }) {
  return (
    <section id="noleggio-bici" className={`${sfondo ? "bg-cremascura/50" : ""} scroll-mt-24 py-24`}>
      <div className="contenitore grid items-center gap-12 lg:grid-cols-12 xl:gap-20">
        {/* FOTO */}
        <Reveal direzione="sinistra" className="lg:col-span-6 xl:col-span-7">
          <div className="grid grid-cols-2 gap-3 xl:gap-4">
            <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-sm shadow-sm">
              <Image
                src="/images/bici/bici-ingresso.jpg"
                alt="Due e-bike a noleggio parcheggiate davanti alla porta d'ingresso di Risvegliarsi"
                fill
                sizes="(min-width: 1280px) 58vw, (min-width: 1024px) 50vw, 100vw"
                className="object-cover object-bottom"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-sm shadow-sm">
              <Image
                src="/images/bici/bici-fronte.jpg"
                alt="Le e-bike con i fari accesi, pronte a partire"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-sm shadow-sm">
              <Image
                src="/images/bici/bici-facciata.jpg"
                alt="E-bike davanti alla facciata della struttura con persiane in legno"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* TESTO */}
        <div className="max-w-2xl lg:col-span-6 xl:col-span-5">
          <Reveal direzione="destra">
            <p className="font-body text-xs uppercase tracking-widest2 text-oro">Novità · Noleggio e-bike</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-inchiostro sm:text-5xl">
              Longobucco, tutta da pedalare
            </h2>
            <div className="mt-5 h-px w-14 bg-oro/50" />
          </Reveal>

          <Reveal direzione="su" ritardoMs={150}>
            <p className="mt-6 font-body text-inchiostro/75">
              Longobucco è un borgo di montagna: vicoli che si arrampicano sulla gola del
              Trionto, salite che tolgono il fiato e discese che regalano scorci sulla Sila.
              Bellissimo, ma impegnativo. Così spesso si finisce per vedere una sola meta,
              magari la Panchina Gigante, e poco altro.
            </p>
          </Reveal>
          <Reveal direzione="su" ritardoMs={250}>
            <p className="mt-4 font-body text-inchiostro/75">
              Con le nostre <strong className="font-semibold text-inchiostro">e-bike a pedalata assistita</strong> il
              paese lo vivi per intero: dal centro storico ai belvedere, dalle chiese ai sentieri
              e alle esperienze dei dintorni, fermandoti dove vuoi, senza fatica e senza
              pensare al parcheggio. Le salite non fanno più paura.
            </p>
          </Reveal>

          <div className="mt-8 space-y-5">
            {puntiForza.map((p, i) => (
              <Reveal key={p.titolo} direzione="su" ritardoMs={300 + i * 100}>
                <div className="border-l-2 border-oro/50 pl-4">
                  <p className="font-display text-xl text-inchiostro">{p.titolo}</p>
                  <p className="mt-1 font-body text-sm text-inchiostro/70">{p.testo}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal direzione="su" ritardoMs={600}>
            <div className="mt-10 flex flex-col items-start gap-3">
              <WhatsAppButton
                label="Chiedi info sul noleggio"
                messaggio={MESSAGGIO_BICI}
                fixed={false}
                testoSempreVisibile
              />
              <p className="font-body text-sm text-inchiostro/55">
                Disponibilità, tariffe e consigli sui percorsi: scrivici, ti rispondiamo noi.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

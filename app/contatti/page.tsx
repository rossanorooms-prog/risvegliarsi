import { site, titolari } from "@/data/config";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contatti — B&B Risvegliarsi Longobucco",
  description:
    "Contatta Risvegliarsi Bed & Benessere a Longobucco (CS): scrivi su WhatsApp a Maurizio o Maria Carmela, o vieni a trovarci in Via Mazzini 43, a due passi dalla piazza.",
};

export default function ContattiPage() {
  const mapsQuery = encodeURIComponent(site.indirizzo);

  return (
    <div className="contenitore py-16 text-center lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 lg:text-left xl:gap-20">
      {/* Colonna testi e contatti */}
      <div className="lg:col-span-5 xl:col-span-4">
        <h1 className="font-display text-4xl text-inchiostro sm:text-5xl">Contatti</h1>
        <p className="mx-auto mt-5 max-w-md font-body text-inchiostro/70 lg:mx-0">
          Il modo più veloce per parlare con noi è WhatsApp: rispondiamo con la
          disponibilità reale delle camere e ti aiutiamo a organizzare l&apos;arrivo.
        </p>

        <p className="mx-auto mt-8 font-display text-2xl italic text-inchiostro">
          Ti accoglieranno i titolari
        </p>
        <div className="mt-6 flex flex-wrap items-start justify-center gap-8 lg:justify-start">
          {titolari.map((t) => (
            <div key={t.nome} className="flex flex-col items-center gap-2">
              <WhatsAppButton
                fixed={false}
                numero={t.whatsappNumero}
                label={t.nome}
                testoSempreVisibile
              />
              <p className="font-body text-xs text-inchiostro/50">
                +{t.whatsappNumero.replace(/^39/, "39 ")}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 h-px w-14 bg-oro/50 lg:mx-0 lg:mt-12" />

        <h2 className="mt-10 font-display text-3xl text-inchiostro">La posizione</h2>
        <p className="mx-auto mt-5 max-w-md font-body text-inchiostro/70 lg:mx-0">
          Siamo lungo la strada che porta al centro del paese, a soli 50 metri
          dalla piazza (praticamente di fronte al comune): notti tranquille e
          allo stesso tempo tutto a due passi. Facile da trovare — tra i B&amp;B
          più moderni del paese. Basta arrivare, poggiare le valigie: il
          check-in è immediato.
        </p>

        <div className="mx-auto mt-14 h-px w-14 bg-oro/50 lg:mx-0 lg:mt-12" />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-body text-inchiostro/70 lg:justify-start">
          {titolari.map((t) => (
            <a
              key={t.nome}
              href={`tel:+${t.whatsappNumero}`}
              className="hover:text-rosso"
            >
              <span className="font-display text-lg text-inchiostro">{t.nome}</span>
              <span className="block text-sm">+{t.whatsappNumero.replace(/^39/, "39 ")}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Mappa: sotto su telefono, grande a destra su schermi larghi */}
      <div className="mt-14 lg:sticky lg:top-28 lg:col-span-7 lg:mt-2 xl:col-span-8">
        <div className="overflow-hidden rounded-2xl border border-inchiostro/10">
          <iframe
            title="Mappa"
            className="h-80 w-full sm:h-96 lg:h-[70vh] lg:min-h-[480px]"
            loading="lazy"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
          />
        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block font-body text-sm text-inchiostro/60 underline decoration-inchiostro/20 underline-offset-4 hover:text-rosso"
        >
          {site.indirizzo} — apri indicazioni stradali
        </a>
      </div>
    </div>
  );
}

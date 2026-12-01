import Image from "next/image";
import { servizi } from "@/data/config";
import NoleggioBici from "@/components/NoleggioBici";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servizi — B&B Risvegliarsi Longobucco",
  description:
    "Parcheggio privato, bagno privato in ogni camera, colazione dolce o salata, Smart TV, check-in immediato e noleggio e-bike: tutti i servizi inclusi al B&B Risvegliarsi di Longobucco.",
};

export default function ServiziPage() {
  return (
    <>
    <div className="contenitore py-16">
      <h1 className="text-center font-display text-4xl text-inchiostro sm:text-5xl">
        Servizi
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-center font-body text-inchiostro/70">
        Tutto quello che trovi incluso nel soggiorno.
      </p>

      <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
      {/* Foto del parcheggio riservato, proprio all'ingresso */}
      <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-inchiostro/10 shadow-sm lg:sticky lg:top-28 lg:col-span-4 lg:max-w-none xl:col-span-3">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src="/images/esterni/parcheggio-riservato.jpg"
            alt="Area di parcheggio riservato agli ospiti, proprio davanti all'ingresso della struttura"
            fill
            className="object-cover"
          />
        </div>
        <p className="bg-cremascura/60 px-4 py-3 text-center font-body text-sm text-inchiostro/70">
          Il parcheggio riservato è proprio davanti all&apos;ingresso della struttura.
        </p>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:mt-0 xl:col-span-9 xl:grid-cols-3 xl:gap-x-14">
        {servizi.map((s) => (
          <div key={s.titolo} className="border-t border-inchiostro/10 pt-4">
            <p className="font-display text-2xl text-rosso">{s.titolo}</p>
            <p className="mt-2 font-body text-inchiostro/70">{s.testo}</p>
          </div>
        ))}
      </div>
      </div>
    </div>

    <NoleggioBici />
    </>
  );
}

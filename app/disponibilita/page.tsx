"use client";

import { useEffect, useState } from "react";
import { camere } from "@/data/config";
import CalendarMonth, { type GiornoInfo } from "@/components/CalendarMonth";
import WhatsAppButton from "@/components/WhatsAppButton";

type Occupazioni = Record<string, Record<string, GiornoInfo>>;

function toISO(d: Date) {
  return d.toISOString().slice(0, 10);
}

function nottiLibereProssimi30(giorniCamera: Record<string, GiornoInfo> | undefined) {
  const oggi = new Date();
  let libere = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(oggi);
    d.setDate(oggi.getDate() + i);
    if (!giorniCamera?.[toISO(d)]?.occupata) libere++;
  }
  return libere;
}

export default function DisponibilitaPage() {
  const [occupazioni, setOccupazioni] = useState<Occupazioni>({});
  const [caricato, setCaricato] = useState(false);

  useEffect(() => {
    fetch("/api/calendar")
      .then((r) => r.json())
      .then((res) => {
        if (res.ok) setOccupazioni(res.data);
        setCaricato(true);
      })
      .catch(() => setCaricato(true));
  }, []);

  return (
    <div className="contenitore py-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
      {/* Testo: centrato su telefono, colonna laterale fissa su schermi grandi */}
      <div className="lg:sticky lg:top-28 lg:col-span-4 xl:col-span-3">
        <h1 className="text-center font-display text-4xl text-inchiostro sm:text-5xl lg:text-left">
          Disponibilità
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-center font-body text-inchiostro/70 lg:mx-0 lg:text-left">
          Verde = libera, rosso = occupata. Per prenotare le date libere scrivici su WhatsApp.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center font-body text-sm uppercase tracking-widest2 text-rosso lg:mx-0 lg:text-left">
          Affrettati, le camere si riempiono in fretta
        </p>
        <div className="mt-10 hidden lg:block">
          <WhatsAppButton label="Prenota su WhatsApp" fixed={false} testoSempreVisibile />
        </div>
      </div>

      <div className="lg:col-span-8 xl:col-span-9">
        {!caricato && (
          <p className="mt-10 text-center font-body text-inchiostro/50 lg:mt-0">Caricamento calendario…</p>
        )}

        {caricato && (
          <div className="mx-auto mt-14 grid max-w-6xl gap-10 sm:grid-cols-2 lg:mt-0 xl:gap-14">
            {camere.map((c) => {
              const giorniCamera = occupazioni[c.slug] || {};
              const libere = nottiLibereProssimi30(giorniCamera);
              return (
                <div key={c.slug}>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="font-display text-2xl text-inchiostro">{c.nome}</p>
                    {libere <= 10 && (
                      <span className="rounded-full bg-rosso/10 px-3 py-1 font-body text-xs uppercase tracking-wide text-rosso">
                        Solo {libere} notti libere nei prossimi 30 giorni
                      </span>
                    )}
                  </div>
                  <CalendarMonth giorni={giorniCamera} />
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-16 flex justify-center lg:hidden">
          <WhatsAppButton label="Prenota su WhatsApp" fixed={false} />
        </div>
      </div>
    </div>
  );
}

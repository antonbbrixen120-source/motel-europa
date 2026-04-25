export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f1b16]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 w-full border-b border-[#1f1b16]/10 bg-[#f5f1e8]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logologo.jpg"
              alt="Motel Europa logo"
              className="h-11 w-11 object-contain"
            />
            <span className="text-lg font-semibold tracking-tight">
              Motel Europa
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#overnatning" className="hover:text-[#8a6b42]">
              Overnatning
            </a>
            <a href="#restaurant" className="hover:text-[#8a6b42]">
              Restaurant
            </a>
            <a href="#selskaber" className="hover:text-[#8a6b42]">
              Selskaber
            </a>
            <a href="#kontakt" className="hover:text-[#8a6b42]">
              Kontakt
            </a>
          </div>

          <a
            href="#kontakt"
            className="rounded-full bg-[#1f1b16] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#8a6b42]"
          >
            Book nu
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative w-full">
        <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden text-center md:min-h-[640px]">
          <img
            src="/hero.jpg"
            alt="Motel Europa"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#f5f1e8]/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5f1e8]/52 via-[#f5f1e8]/22 to-[#f5f1e8]/62" />

          <div className="relative z-10 mx-auto max-w-4xl px-6">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#8a6b42]">
              På toppen af Himmerland
            </p>

            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              Ro, udsigt og overnatning i naturskønne omgivelser
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#4f463b] md:text-lg">
              Et familiedrevet motel siden 1984 med afslappet atmosfære,
              restaurant og kort afstand til både Aalborg og Himmerland.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#kontakt"
                className="rounded-full bg-[#1f1b16] px-7 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:bg-[#8a6b42]"
              >
                Book værelse
              </a>

              <a
                href="#overnatning"
                className="rounded-full border border-[#1f1b16]/20 bg-[#f5f1e8]/45 px-7 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/80"
              >
                Se værelser
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#8a6b42]">
            Velkommen
          </p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Et roligt ophold med ægte motelstemning.
          </h2>
        </div>

        <div className="text-lg leading-9 text-[#5b5145]">
          <p>
            Motel Europa ligger i naturskønne omgivelser i Himmerland. Her er
            plads til at trække vejret, nyde de grønne omgivelser og føle sig
            hjemme i en afslappet og hyggelig atmosfære.
          </p>
          <p className="mt-6">
            Uanset om du kommer for en enkelt overnatning, en middag i
            restauranten eller et selskab, er fokus enkelt: god service, ro og
            personlig stemning.
          </p>
        </div>
      </section>

      {/* VÆRELSER */}
      <section id="overnatning" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#8a6b42]">
              Overnatning
            </p>
            <h2 className="text-4xl font-semibold tracking-tight">
              Værelser med alt det nødvendige
            </h2>
          </div>

          <p className="max-w-xl text-[#5b5145]">
            Motel Europa råder over 36 dobbeltværelser med eget bad/toilet,
            trådløst wi-fi og TV.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            [
              "room1.jpg",
              "Dobbeltværelse",
              "Komfortabel overnatning for to personer i rolige omgivelser.",
            ],
            [
              "room2.jpg",
              "Morgenmad inkluderet",
              "Ved overnatning er morgenmadsbuffet inkluderet i restauranten.",
            ],
            [
              "room3.jpg",
              "Selskabsrabat",
              "Ved overnatning i forbindelse med selskaber gives der 20% rabat.",
            ],
          ].map(([img, title, text]) => (
            <div
              key={title}
              className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5"
            >
              <img
                src={`/${img}`}
                alt={title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-[#6b6258]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESTAURANT */}
      <section
        id="restaurant"
        className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:grid-cols-2"
      >
        <div className="overflow-hidden rounded-[2.5rem]">
          <img
            src="/restaurant.jpg"
            alt="Restaurant"
            className="h-full min-h-[420px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center rounded-[2.5rem] bg-[#1f1b16] p-10 text-white md:p-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#d6c4a7]">
            Restaurant
          </p>
          <h2 className="text-4xl font-semibold tracking-tight">
            Mad, hygge og panoramaudsigt.
          </h2>
          <p className="mt-6 leading-8 text-white/70">
            I restauranten kan gæster nyde udsigten, en hyggelig og familiær
            tone samt dagens ret og 2-retters menu.
          </p>

          <div className="mt-8 grid gap-3 text-sm">
            <div className="rounded-2xl bg-white/10 p-4">
              Restaurant åben kl. 7.00 - 9.30 og 17.00 - 20.00
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              Dagens ret: 115 kr.
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              Dagens 2-retters menu: 175 kr.
            </div>
          </div>
        </div>
      </section>

      {/* SELSKABER */}
      <section id="selskaber" className="mx-auto max-w-7xl px-10 pb-24">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-[#e8ddcb] p-10 md:p-14">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#8a6b42]">
              Selskaber
            </p>

            <h2 className="text-4xl font-semibold tracking-tight">
              Fest, konfirmation, møde eller reception i rolige omgivelser.
            </h2>

            <p className="mt-6 leading-8 text-[#5b5145]">
              Motel Europa tilbyder selskabsmenuer, festarrangementer, kurser,
              møder og receptioner. Brochuren samler menuer, priser og
              muligheder ét sted.
            </p>

            <div className="mt-8 grid gap-3 text-sm text-[#2b251f]">
              <div className="rounded-2xl bg-white/55 p-4">
                Festarrangementer fra min. 12 kuverter
              </div>
              <div className="rounded-2xl bg-white/55 p-4">
                Selskabsmenuer, buffet og konfirmationsmenu
              </div>
              <div className="rounded-2xl bg-white/55 p-4">
                Kurser, møder, brunch og restaurant
              </div>
            </div>

            <a
              href="/brochure.pdf"
              target="_blank"
              className="mt-8 inline-block rounded-full bg-[#1f1b16] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#8a6b42]"
            >
              Åbn brochure
            </a>
          </div>

          <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-sm ring-1 ring-black/5">
            <div className="border-b border-black/10 px-6 py-4">
              <h3 className="text-lg font-semibold">Brochure</h3>
              <p className="text-sm text-[#6b6258]">
                Scroll igennem Motel Europas brochure direkte her.
              </p>
            </div>

            <iframe src="/brochure.pdf" className="h-[620px] w-full" />
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-14">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#8a6b42]">
                Kontakt
              </p>
              <h2 className="text-4xl font-semibold tracking-tight">
                Klar til at booke?
              </h2>
              <p className="mt-5 text-[#5b5145]">
                Kontakt Motel Europa for overnatning, bordbestilling eller
                spørgsmål om selskaber.
              </p>
            </div>

            <div className="space-y-4 text-[#2b251f]">
              <p>
                <span className="font-semibold">Adresse:</span> Hobrovej 890,
                9230 Svenstrup J
              </p>
              <p>
                <span className="font-semibold">Telefon:</span> +45 98 38 41 33
              </p>
              <p>
                <span className="font-semibold">Mail:</span>{" "}
                info@moteleuropa.dk
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href="tel:+4598384133"
                  className="inline-block rounded-full bg-[#1f1b16] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#8a6b42]"
                >
                  Ring nu
                </a>

                <a
                  href="mailto:info@moteleuropa.dk"
                  className="inline-block rounded-full border border-[#1f1b16]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#1f1b16] transition hover:bg-[#f5f1e8]"
                >
                  Send mail
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1f1b16]/10 px-6 py-10 text-center text-sm text-[#6b6258]">
        Motel Europa · Hobrovej 890 · 9230 Svenstrup J · +45 98 38 41 33
      </footer>
    </main>
  )
}
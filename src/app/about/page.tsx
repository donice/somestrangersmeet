import Image from "next/image";

const communityPhoto = "https://picsum.photos/seed/ssm-community/800/600";
const founderPhoto = "https://picsum.photos/seed/donice-ubaru/600/800";

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-br from-purple-100 via-rose-100 to-amber-100 pt-16 pb-24 sm:pt-20 sm:pb-28">
        <div className="relative mx-auto w-full max-w-5xl px-4 text-center">
          <p className="inline-flex rounded-full border border-purple-300 bg-white/70 px-4 py-1.5 font-space-mono text-xs uppercase tracking-widest text-purple-800">
            About
          </p>
          <h1 className="mt-6 text-5xl leading-tight text-rose-950 sm:text-6xl md:text-7xl">
            Some Strangers Meet
          </h1>
          <p className="mt-4 text-lg font-bold text-amber-900 sm:text-xl">
            Strangers today. Stories tomorrow.
          </p>
        </div>
        {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative wave divider */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -bottom-px h-20 w-full sm:h-28 md:h-36"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            className="text-teal-100"
            d="M0 96 C 180 160, 360 40, 540 80 S 900 160, 1080 96 S 1320 40, 1440 80 L 1440 160 L 0 160 Z"
          />
        </svg>
      </section>

      <section
        className="overflow-hidden bg-teal-100 py-14 sm:py-20"
        aria-label="About Some Strangers Meet"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 md:grid-cols-2 md:items-center">
          <div>
            <p className="inline-flex rounded-full bg-teal-700 px-4 py-1.5 font-space-mono text-xs uppercase tracking-widest text-teal-50">
              The community
            </p>
            <div className="mt-5 space-y-4 leading-relaxed text-teal-950/80 sm:text-lg">
              <p>
                Some Strangers Meet is a community built around one simple idea:
                some of the best people you&apos;ll ever meet are people you
                haven&apos;t met yet.
              </p>
              <p>
                We&apos;re creating spaces and experiences that bring people
                together, spark conversations, encourage meaningful connections
                and make room for friendships that might never have happened
                otherwise.
              </p>
              <p>
                From intimate hangouts and games to outdoor adventures,
                conversations, parties and getaways, we make it easier for
                people to step outside their usual circles, meet new faces and
                experience life with others.
              </p>
              <p>
                We believe life happens beyond our screens. Sometimes, all it
                takes is showing up, sitting beside a stranger and being open to
                a conversation you didn&apos;t know you needed.
              </p>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-md rotate-2 rounded-sm bg-white p-3 shadow-2xl">
            <div className="aspect-4/3 overflow-hidden bg-zinc-200">
              <Image
                src={communityPhoto}
                alt="Members of Some Strangers Meet hanging out together"
                width={800}
                height={600}
                loading="lazy"
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mx-auto mt-10 w-full max-w-5xl px-4">
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-100 p-6 sm:p-7">
            <p className="text-xl font-bold text-rose-950 sm:text-2xl">
              Not Me Too. Not just me, but us.
            </p>
            <p className="mt-2 leading-relaxed text-rose-950/80 sm:text-lg">
              We&apos;re not just organising events. We&apos;re creating
              opportunities for people to find their people, one experience at a
              time.
            </p>
          </div>

          <p className="mt-6 rounded-2xl border-4 border-amber-800/80 bg-pink-600 px-6 py-7 text-center font-sarina text-3xl text-amber-50 sm:text-4xl">
            Come as strangers. Leave with stories.
          </p>
        </div>
      </section>

      <section
        className="overflow-hidden bg-amber-100 py-14 sm:py-20"
        aria-labelledby="founder-heading"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 md:grid-cols-2 md:items-center">
          <div>
            <p className="inline-flex rounded-full bg-orange-600 px-4 py-1.5 font-space-mono text-xs uppercase tracking-widest text-amber-50">
              The founder
            </p>
            <h2
              id="founder-heading"
              className="mt-5 text-4xl text-amber-950 sm:text-5xl"
            >
              Donice Ubaru
            </h2>
            <p className="mt-2 font-space-mono text-xs uppercase tracking-widest text-orange-700 sm:text-sm">
              Founder, Some Strangers Meet
            </p>
            <div className="mt-5 space-y-4 leading-relaxed text-amber-950/80 sm:text-lg">
              <p>
                Donice Ubaru is a Nigerian software engineer, entrepreneur,
                content creator and community builder interested in technology,
                creativity and human connection.
              </p>
              <p>
                She believes some of life&apos;s most interesting experiences
                happen when we step outside our familiar circles and make room
                for new people.
              </p>
              <p>
                That belief inspired her to start Some Strangers Meet: an idea
                driven by the desire to create spaces where people can connect,
                share experiences and build friendships beyond their everyday
                routines.
              </p>
              <p>
                Beyond Some Strangers Meet, Donice spends her time building
                technology products, exploring ideas, creating content and
                finding interesting ways to bring people together.
              </p>
              <p>
                For her, Some Strangers Meet is more than an events platform.
                It&apos;s an opportunity to build a community around something
                we often overlook: the people we haven&apos;t met yet.
              </p>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-md -rotate-2 rounded-sm bg-white p-3 shadow-2xl md:order-first">
            <div className="aspect-3/4 overflow-hidden bg-zinc-200">
              <Image
                src={founderPhoto}
                alt="Portrait of Donice Ubaru, founder of Some Strangers Meet"
                width={600}
                height={800}
                loading="lazy"
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mx-auto mt-10 w-full max-w-5xl px-4">
          <blockquote className="rounded-2xl bg-linear-to-r from-purple-600 via-pink-600 to-rose-600 px-6 py-8 text-lg font-semibold leading-snug text-white sm:px-10 sm:text-2xl">
            Her idea is simple: the world gets a little more interesting when we
            stop making everything about ourselves and start making room for
            each other.
          </blockquote>
        </div>
      </section>
    </>
  );
}

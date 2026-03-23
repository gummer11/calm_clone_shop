import heroImage from "@/assets/hero-wellness.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-surface-warm">
      <div className="container grid min-h-[520px] grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Text */}
        <div className="flex flex-col gap-6 animate-fade-up">
          <span className="w-fit rounded-full bg-badge px-3 py-1 text-xs font-medium text-badge-foreground tracking-wide uppercase">
            Természetes nyugalom
          </span>
          <h1 className="text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            Találd meg a belső békéd (teszt by Vili)
          </h1>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            Gondosan válogatott anti-stressz termékek, amelyek segítenek
            lelassulni egy rohanó világban. Természetes alapanyagok, tudatos
            tervezés.
          </p>
          <a
            href="#termekek"
            className="group mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.97]"
          >
            Fedezd fel a termékeket
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Image */}
        <div
          className="relative animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          <div className="overflow-hidden rounded-2xl shadow-2xl shadow-foreground/8">
            <img
              src={heroImage}
              alt="Anti-stressz wellness termékek természetes anyagokból"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          {/* Floating badge */}
          <div
            className="absolute -bottom-4 -left-4 rounded-xl bg-card p-4 shadow-lg animate-fade-up"
            style={{ animationDelay: "500ms" }}
          >
            <p className="text-2xl">🧘</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              12+ termék
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

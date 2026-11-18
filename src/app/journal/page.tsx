import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";

const IMG = {
  editorial1:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBuEfkNsLqGt-WJlJGrYBQGkzt33h7c3f4Uq1lp33rAUqLDSkEHBKPwtEv68FD7RDfZaqeq5wOgIkPd-Vkg-VGzIu5z8FuVElRZwJ9NzozV9GBqHPamMZXGdWGUkvb5193eiV6co5uuk8h9gze7tX3ZmVVsegeXx7yLy_616M_6FcXNXdu0wg4N0-KrFt4h7QWMgmSzD4XBZ3cPPlI1ey9aAsD7LiKLkxwEASYjkPk",
  editorial2:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBKEAnv0tT_Y1iO_3Sc1LuR5Y_rAsP-WcitZ8gRHU1J90lIp3uqYXY4rh8zy20_u782WZgg39XoS8ZTtb-Mf2TT6PIEHyKZp445lh8rUGqTShKuZOl16EB8AoZH_OLkAwT0zY4ZlsPqO74tFiv6YYwMXsywaHrOW_ayn6cxRj2aZJl5i5JDasIrRgJDqBvvXsWqvSAunVrHALQeRueMN9AZZM01oqIG01YPiVFUoNw",
};

const ARTICLES = [
  {
    id: "hypertrophy-timing",
    tag: "ATHLETE SPOTLIGHT",
    tagClass: "text-primary-fixed",
    title: "HYPERTROPHY TIMING: THE 45-MINUTE ANABOLIC GATEWAY",
    meta: "6 MIN READ • PROTOCOL 01",
    img: IMG.editorial1,
    alt: "Crossfit athlete kettlebell conditioning",
    intro:
      "Discover why rapid leucine-spiking with CFM Isolate right after high-tension sets preserves lean myofibrillar mass.",
    body: [
      "High-tension resistance training opens a narrow anabolic window. For roughly 45 minutes after your last working set, muscle protein synthesis is primed by mechanical load and elevated blood flow - but only if amino acids are available.",
      "A 25 g serving of cold cross-flow micro-filtered whey isolate delivers a leucine spike above the 2.5 g threshold associated with maximal mTOR activation. CFM processing preserves the intact peptide fractions that make that spike fast and complete.",
      "Practical protocol: finish your final set, consume 25-30 g isolate in water within 20 minutes, then follow with a whole-food meal 60-90 minutes later. Keep the shake low in fat so gastric emptying stays rapid.",
      "Consistency beats perfection. Athletes who hit the post-training window across 80% of weekly sessions report measurably better lean-mass retention across a 12-week block than those who only hit it occasionally.",
    ],
  },
  {
    id: "omega-3-recovery",
    tag: "RECOVERY SCIENCE",
    tagClass: "text-secondary-container",
    title: "OMEGA-3 INDEX & CENTRAL NERVOUS SYSTEM RECOVERY",
    meta: "5 MIN READ • PROTOCOL 02",
    img: IMG.editorial2,
    alt: "Female track sprinter recovery",
    intro:
      "How high-potency EPA and DHA down-regulate post-workout systemic inflammatory cascades for faster rebound.",
    body: [
      "Hard training is controlled damage. The adaptation happens during recovery, and systemic inflammation is the throttle. Omega-3 fatty acids modulate that response by shifting eicosanoid production toward a less inflammatory profile.",
      "An omega-3 index above 8% is associated with faster perceived recovery and lower resting heart rate in endurance athletes. Most diets sit below 4%, which is why a concentrated EPA/DHA softgel is one of the highest-leverage recovery tools available.",
      "Timing is flexible: split doses across meals to improve absorption, and keep the softgels cold and dark. Pair with adequate sleep - omega-3 status and sleep quality compound each other.",
      "Re-test your index every 4 months. Recovery is individual, so measure rather than guess, then adjust EPA/DHA intake until you land in the target zone.",
    ],
  },
];

export default function JournalPage() {
  return (
    <>
      <Header title="Journal" showBack />
      <main className="flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full px-margin-mobile pt-4 pb-32 gap-4 lg:max-w-5xl lg:mx-auto">
          <section>
            <span className="font-label-caps text-label-caps uppercase text-primary-fixed tracking-widest">
              PERFORMANCE INTELLIGENCE
            </span>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile uppercase text-primary mt-1">
              THE APEX JOURNAL
            </h1>
            <p className="font-body-sm text-[13px] text-on-surface-variant mt-2">
              Evidence-led protocols from the lab and the field. No hype, just
              what the data supports.
            </p>
          </section>

          <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          {ARTICLES.map((a) => (
            <article
              key={a.id}
              id={a.id}
              className="scroll-mt-20 relative rounded-xl overflow-hidden bg-surface-container shadow-xl"
            >
              <div className="h-44 w-full relative">
                <img
                  className="w-full h-full object-cover"
                  alt={a.alt}
                  src={a.img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/40 to-transparent"></div>
                <span
                  className={
                    "absolute top-3 left-3 px-2 py-0.5 rounded bg-surface-container-lowest/80 font-label-caps text-[9px] uppercase backdrop-blur-sm " +
                    a.tagClass
                  }
                >
                  {a.tag}
                </span>
              </div>
              <div className="p-4 pt-1">
                <h2 className="font-headline-sm text-base uppercase text-primary">
                  {a.title}
                </h2>
                <p className="font-label-caps text-[9px] text-outline mt-1 uppercase">
                  {a.meta}
                </p>
                <p className="font-body-sm text-[13px] text-on-surface-variant mt-2 italic">
                  {a.intro}
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {a.body.map((p, i) => (
                    <p
                      key={i}
                      className="font-body-sm text-[13px] text-on-surface-variant leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-3 border border-outline-variant/20">
            <p className="font-body-sm text-[13px] text-on-surface-variant">
              Want the protocols applied for you? Build a stack matched to your
              training block.
            </p>
            <a
              href="/categories"
              className="h-10 bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps rounded-lg flex items-center justify-center uppercase font-bold active:scale-[0.98] transition-transform"
            >
              EXPLORE STACKS
            </a>
          </div>
        </div>
      </main>
      <BottomNav active="home" />
    </>
  );
}

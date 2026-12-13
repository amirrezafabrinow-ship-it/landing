import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flavors } from "./data/flavors";

gsap.registerPlugin(ScrollTrigger);

function FruitCloud({ variant }: { variant: "hero" | "green" | "juice" | "final" }) {
  return (
    <div className={"fruit-cloud fruit-cloud--" + variant} aria-hidden="true">
      <span data-depth="18" className="fruit-shape fruit-shape--orange" />
      <span data-depth="-24" className="fruit-shape fruit-shape--slice" />
      <span data-depth="32" className="fruit-shape fruit-shape--mango" />
      <span data-depth="-14" className="fruit-shape fruit-shape--leaf" />
      <span data-depth="22" className="fruit-shape fruit-shape--berry" />
    </div>
  );
}

function App() {
  const canRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [selectedFlavor, setSelectedFlavor] = useState("three-jewels");
  const activeFlavor = flavors.find((flavor) => flavor.id === selectedFlavor) ?? flavors[0];

  const flavorStyle = {
    "--flavor-accent": activeFlavor.accent,
    "--flavor-wash": activeFlavor.wash
  } as CSSProperties;

  useLayoutEffect(() => {
    const can = canRef.current;
    const progress = progressRef.current;
    if (!can || !progress) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 900px)",
        mobile: "(max-width: 899px)",
        reduce: "(prefers-reduced-motion: reduce)"
      },
      (context) => {
        const conditions = context.conditions as { desktop: boolean; mobile: boolean; reduce: boolean };
        if (conditions.reduce) {
          gsap.set(progress, { scaleX: 0 });
          return;
        }

        const positions = conditions.desktop
          ? [
              { x: "18vw", y: "0vh", rotation: -7, scale: 1.02 },
              { x: "-18vw", y: "-1vh", rotation: 11, scale: 0.94 },
              { x: "19vw", y: "1vh", rotation: -16, scale: 1.04 },
              { x: "-17vw", y: "-1vh", rotation: 9, scale: 0.88 },
              { x: "5vw", y: "0vh", rotation: -3, scale: 1.12 },
              { x: "17vw", y: "0vh", rotation: 5, scale: 1.0 }
            ]
          : [
              { x: "5vw", y: "2vh", rotation: -5, scale: 0.82 },
              { x: "-4vw", y: "0vh", rotation: 7, scale: 0.78 },
              { x: "5vw", y: "2vh", rotation: -10, scale: 0.82 },
              { x: "-4vw", y: "1vh", rotation: 6, scale: 0.74 },
              { x: "0vw", y: "0vh", rotation: -2, scale: 0.88 },
              { x: "5vw", y: "1vh", rotation: 4, scale: 0.82 }
            ];

        gsap.set(can, { xPercent: -50, yPercent: -50, ...positions[0] });
        const journey = gsap.timeline({
          scrollTrigger: {
            trigger: "#experience",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
            invalidateOnRefresh: true
          }
        });

        positions.slice(1).forEach((position) => {
          journey.to(can, { ...position, duration: 1, ease: "none" });
        });

        gsap.to(progress, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#experience",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                toggleActions: "play none none reverse"
              }
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((element) => {
          const depth = Number(element.dataset.depth || 24);
          gsap.to(element, {
            y: depth,
            rotation: conditions.desktop ? 8 : 3,
            ease: "none",
            scrollTrigger: {
              trigger: "#experience",
              start: "top top",
              end: "bottom bottom",
              scrub: 1.4
            }
          });
        });

        return () => {
          journey.kill();
          ScrollTrigger.getAll().forEach((trigger) => {
            if (trigger.vars.trigger === "#experience") trigger.kill();
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  const handleFlavorPointer = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", (event.clientX - rect.left) + "px");
    event.currentTarget.style.setProperty("--pointer-y", (event.clientY - rect.top) + "px");
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-shell" style={flavorStyle}>
      <a className="skip-link" href="#hero">Skip to content</a>

      <header className="site-header">
        <a className="brand-lockup" href="#hero" aria-label="RANI home">
          <span className="brand-mark">R</span>
          <span className="brand-type">RANI<small>FRUIT DRINK</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#fruit-world">The world</a>
          <a href="#flavours">Flavours</a>
          <a href="#product">The can</a>
        </nav>
        <a className="header-link" href="#final">LET'S FLOW <span aria-hidden="true">↗</span></a>
      </header>

      <div className="scroll-progress" aria-hidden="true"><div ref={progressRef} className="scroll-progress__bar" /></div>

      <div ref={canRef} className="can-stage" role="img" aria-label="RANI Three Jewels Cocktail fruit drink can, 235 ml">
        <div className="can-halo" />
        <img className="hero-can" src={`${import.meta.env.BASE_URL}rani-three-jewels.webp`} alt="RANI Three Jewels Cocktail fruit drink can, 235 ml" draggable="false" />
        <div className="can-ground-shadow" />
      </div>

      <main id="experience">
        <section className="scene hero-scene" id="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-topline"><span>01 / A FRUIT-FORWARD STATE OF MIND</span><span>EST. GOOD VIBES</span></div>
          <FruitCloud variant="hero" />
          <div className="hero-copy">
            <p className="eyebrow eyebrow--light" data-reveal><i /> THE REFRESHMENT REVOLUTION</p>
            <h1 id="hero-title" data-reveal>UNLEASH<br /><em>THE FRUIT.</em></h1>
            <p className="hero-deck" data-reveal>Real fruit vibes.<br />Refreshment in every sip.</p>
            <button className="round-cta round-cta--light" onClick={() => scrollTo("fruit-world")}>EXPLORE THE FLAVOUR <span aria-hidden="true">↘</span></button>
          </div>
          <div className="hero-stamp" aria-hidden="true"><span>OPEN</span><b>UP</b><span>THE</span><b>GOOD</b><span>STUFF</span></div>
          <div className="scroll-cue"><span>SCROLL TO LET IT FLOW</span><i aria-hidden="true">↓</i></div>
          <div className="hero-side-note">RANI / THE FRUIT SIDE OF LIFE</div>
        </section>

        <section className="scene fruit-world-scene" id="fruit-world" aria-labelledby="world-title">
          <div className="scene-number scene-number--dark">02 <span>THE FRUIT WORLD</span></div>
          <FruitCloud variant="green" />
          <div className="fruit-world-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-copy section-copy--right">
            <p className="eyebrow" data-reveal><i /> A LITTLE MORE COLOUR</p>
            <h2 id="world-title" data-reveal>STRAIGHT INTO<br /><em>THE FRUIT</em><br />WORLD.</h2>
            <p className="section-deck" data-reveal>Step out of the ordinary. Follow the colour, chase the good stuff, and let every scroll take you somewhere brighter.</p>
            <div className="micro-note" data-reveal><b>01 — 06</b><span>ONE CAN. A WHOLE NEW WORLD.</span></div>
          </div>
          <div className="vertical-word vertical-word--green" aria-hidden="true">FRESH / FEELING</div>
        </section>

        <section className="scene juicy-scene" id="juicy" aria-labelledby="juicy-title">
          <div className="scene-number scene-number--light">03 <span>THE JUICY MOMENT</span></div>
          <div className="juice-splash juice-splash--one" aria-hidden="true" />
          <div className="juice-splash juice-splash--two" aria-hidden="true" />
          <FruitCloud variant="juice" />
          <div className="section-copy section-copy--left">
            <p className="eyebrow eyebrow--light" data-reveal><i /> TURN THE FEELING UP</p>
            <h2 id="juicy-title" data-reveal>MORE FRUIT.<br /><em>MORE</em><br />FEELING.</h2>
            <p className="section-deck section-deck--light" data-reveal>A little splash of colour. A big shift in mood. This is your cue to make the everyday feel anything but.</p>
            <button className="text-link text-link--light" onClick={() => scrollTo("flavours")}>FIND YOUR FRUIT <span aria-hidden="true">↗</span></button>
          </div>
          <div className="juice-caption" aria-hidden="true">SPLASH<br />INTO IT.</div>
          <div className="scene-index scene-index--light">R / 03</div>
        </section>

        <section className="scene flavor-scene" id="flavours" aria-labelledby="flavor-title">
          <div className="scene-number scene-number--dark">04 <span>DISCOVER THE RANGE</span></div>
          <div className="flavor-backdrop" aria-hidden="true" />
          <div className="flavor-content">
            <p className="eyebrow" data-reveal><i /> PICK YOUR PALETTE</p>
            <h2 id="flavor-title" data-reveal>FIND YOUR<br /><em>FRUIT MOOD.</em></h2>
            <p className="flavor-intro" data-reveal>Every name opens a new colour world. Choose a RANI Fruit Drink flavour and let the scene shift with you.</p>
            <div className="flavor-current" data-reveal aria-live="polite">
              <span className={"flavor-current__fruit " + activeFlavor.fruitClass} aria-hidden="true" />
              <div><small>YOU'RE EXPLORING</small><strong>{activeFlavor.name}</strong><p>{activeFlavor.note}</p></div>
            </div>
            <div className="flavor-list" onPointerMove={handleFlavorPointer} role="group" aria-label="Select a RANI Fruit Drink flavour">
              {flavors.map((flavor, index) => (
                <button key={flavor.id} type="button" className={"flavor-option" + (selectedFlavor === flavor.id ? " is-active" : "")}
                  onClick={() => setSelectedFlavor(flavor.id)} aria-pressed={selectedFlavor === flavor.id}>
                  <span className="flavor-option__index">0{index + 1}</span>
                  <span className="flavor-option__name">{flavor.name}</span>
                  <span className="flavor-option__arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <p className="asset-note">PACK SHOWN: THREE JEWELS COCKTAIL. OTHER FLAVOURS ARE RANGE REFERENCES; THEIR PACK DESIGNS ARE NOT DEPICTED.</p>
          </div>
          <div className="flavor-side-mark" aria-hidden="true">CHOOSE / YOUR / COLOUR</div>
        </section>

        <section className="scene spotlight-scene" id="product" aria-labelledby="product-title">
          <div className="scene-number scene-number--light">05 <span>THE PRODUCT SPOTLIGHT</span></div>
          <div className="spotlight-rings" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-copy section-copy--left spotlight-copy">
            <p className="eyebrow eyebrow--light" data-reveal><i /> THE ORIGINAL HERO</p>
            <h2 id="product-title" data-reveal>ONE CAN.<br /><em>ENDLESS</em><br />REFRESHMENT.</h2>
            <p className="section-deck section-deck--light" data-reveal>Meet the can at the centre of it all. The original Three Jewels Cocktail pack, exactly as supplied.</p>
            <div className="product-facts" data-reveal>
              <span><small>RANGE</small><b>THREE JEWELS</b></span>
              <span><small>VARIANT</small><b>COCKTAIL FRUIT DRINK</b></span>
              <span><small>PACK</small><b>235 ML</b></span>
            </div>
          </div>
          <div className="spotlight-label" aria-hidden="true">THE CAN<br />THAT STARTS<br />THE STORY.</div>
        </section>

        <section className="scene final-scene" id="final" aria-labelledby="final-title">
          <FruitCloud variant="final" />
          <div className="final-sunburst" aria-hidden="true" />
          <div className="final-copy">
            <p className="eyebrow" data-reveal><i /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h2 id="final-title" data-reveal>READY FOR<br />YOUR NEXT<br /><em>REFRESH?</em></h2>
            <button className="round-cta round-cta--dark" onClick={() => scrollTo("hero")}>DISCOVER RANI <span aria-hidden="true">↗</span></button>
            <p className="final-footnote">LET THE GOOD VIBES KEEP FLOWING.</p>
          </div>
          <div className="final-number" aria-hidden="true">06 — THE GOOD STUFF NEVER STOPS</div>
          <a className="back-top" href="#hero" aria-label="Back to top">↑</a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand-lockup brand-lockup--footer" href="#hero"><span className="brand-mark">R</span><span className="brand-type">RANI<small>FRUIT DRINK</small></span></a>
        <p>LET THE FRUIT FLOW<span>© RANI EXPERIENCE CONCEPT</span></p>
        <a href="#hero">BACK TO THE TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
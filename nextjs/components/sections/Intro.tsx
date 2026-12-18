'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const DISCOVERED = 'discovered'.split('');
const DESIRED = 'desired'.split('');
const CHOSEN = 'chosen'.split('');

/**
 * The Cliqover Effect — Director's Cut (~3.55s)
 * One continuous kinetic typographic composition governed by a single living
 * crimson drop that motivates every reveal, magnetic pull, punctuation snap,
 * full-viewport crimson swell, and seamless curved transformation into the S01 sphere.
 */
export default function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const beRef = useRef<HTMLSpanElement>(null);

  const beSlot1Ref = useRef<HTMLSpanElement>(null);
  const beSlot2Ref = useRef<HTMLSpanElement>(null);
  const beSlot3Ref = useRef<HTMLSpanElement>(null);

  const discWrapRef = useRef<HTMLSpanElement>(null);
  const desWrapRef = useRef<HTMLSpanElement>(null);
  const chosWrapRef = useRef<HTMLSpanElement>(null);
  const punctAnchorRef = useRef<HTMLSpanElement>(null);

  const portalRef = useRef<HTMLDivElement>(null);
  const portalImgRef = useRef<HTMLImageElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const withRef = useRef<HTMLParagraphElement>(null);
  const wmRef = useRef<HTMLImageElement>(null);
  const ptrRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const html = document.documentElement;
    if (html.getAttribute('data-intro') !== 'active') return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const pulse = pulseRef.current;
    const be = beRef.current;
    const beSlot1 = beSlot1Ref.current;
    const beSlot2 = beSlot2Ref.current;
    const beSlot3 = beSlot3Ref.current;
    const discWrap = discWrapRef.current;
    const desWrap = desWrapRef.current;
    const chosWrap = chosWrapRef.current;
    const punctAnchor = punctAnchorRef.current;
    const portal = portalRef.current;
    const portalImg = portalImgRef.current;
    const brand = brandRef.current;
    const withEl = withRef.current;
    const wm = wmRef.current;
    const ptr = ptrRef.current;

    if (
      !root || !dot || !pulse || !be || !beSlot1 || !beSlot2 || !beSlot3 ||
      !discWrap || !desWrap || !chosWrap || !punctAnchor ||
      !portal || !portalImg || !brand || !withEl || !wm || !ptr
    ) {
      html.setAttribute('data-intro', 'done');
      return;
    }

    let cancelled = false;
    let masterTl: gsap.core.Timeline | null = null;

    const heroStage = document.querySelector<HTMLElement>('#hero .hero__stage');
    const heroGlyphs = document.querySelector<HTMLElement>('#hero .hero__glyphs');
    const heroLead = document.querySelector<HTMLElement>('#hero .hero__lead');
    const heroLink = document.querySelector<HTMLElement>('#hero .hero__link');
    const heroOrbit = document.querySelector<HTMLElement>('#hero .hero__orbit');
    const heroMoon = document.querySelector<HTMLElement>('#hero .hero__moon');
    const navEl = document.querySelector<HTMLElement>('#navigation');

    const finishIntro = () => {
      try {
        sessionStorage.setItem('cliqover_intro_seen', '1');
      } catch {
        // Ignore storage restrictions
      }
      if (heroStage) gsap.set(heroStage, { clearProps: 'opacity,visibility' });
      if (heroGlyphs) gsap.set(heroGlyphs, { clearProps: 'transform,opacity,clip-path' });
      if (heroLead) gsap.set(heroLead, { clearProps: 'transform,opacity' });
      if (heroLink) gsap.set(heroLink, { clearProps: 'transform,opacity' });
      if (heroOrbit) gsap.set(heroOrbit, { clearProps: 'transform,opacity' });
      if (heroMoon) gsap.set(heroMoon, { clearProps: 'transform,opacity' });
      if (navEl) gsap.set(navEl, { clearProps: 'transform,opacity' });
      html.setAttribute('data-intro', 'done');
    };

    const failSafe = window.setTimeout(finishIntro, 4800);

    // Prepare hero elements immediately before fonts resolve
    if (heroStage) gsap.set(heroStage, { opacity: 0 });
    if (heroGlyphs) gsap.set(heroGlyphs, { yPercent: 95, opacity: 0 });
    if (heroLead) gsap.set(heroLead, { y: 22, opacity: 0 });
    if (heroLink) gsap.set(heroLink, { y: 16, opacity: 0 });
    if (heroOrbit) gsap.set(heroOrbit, { scale: 0.72, opacity: 0 });
    if (heroMoon) gsap.set(heroMoon, { scale: 0, opacity: 0 });
    if (navEl) gsap.set(navEl, { y: -18, opacity: 0 });

    const runTimeline = () => {
      if (cancelled) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cx = vw / 2;
      const cy = vh / 2;
      const fullDiag = Math.hypot(vw, vh) * 1.35;

      // Exact optical slot positions measured after webfont metrics settle
      const rBe1 = beSlot1.getBoundingClientRect();
      const rBe2 = beSlot2.getBoundingClientRect();
      const rBe3 = beSlot3.getBoundingClientRect();

      const rDisc = discWrap.getBoundingClientRect();
      const rDes = desWrap.getBoundingClientRect();
      const rPunct = punctAnchor.getBoundingClientRect();

      const punctX = rPunct.left + rPunct.width / 2;
      const punctY = rPunct.top + rPunct.height / 2;
      const punctSize = Math.max(18, Math.round(rPunct.width));

      const stageRect = heroStage?.getBoundingClientRect();
      const targetDiam =
        stageRect && stageRect.width > 0 ? stageRect.width : Math.min(vw * 0.36, vh * 0.6);
      const targetCx = stageRect && stageRect.width > 0 ? stageRect.left + stageRect.width / 2 : vw * 0.66;
      const targetCy = stageRect && stageRect.height > 0 ? stageRect.top + stageRect.height / 2 : vh * 0.66;

      const discChars = gsap.utils.toArray<HTMLElement>('.intro__ch', discWrap);
      const desChars = gsap.utils.toArray<HTMLElement>('.intro__ch', desWrap);
      const chosChars = gsap.utils.toArray<HTMLElement>('.intro__ch', chosWrap);

      // Initial optical placements
      gsap.set(dot, { xPercent: -50, yPercent: -50, left: cx, top: cy, width: 11, height: 11, opacity: 0, scale: 0 });
      gsap.set(pulse, { xPercent: -50, yPercent: -50, left: cx, top: cy, scale: 0.4, opacity: 0 });
      gsap.set(portal, { xPercent: -50, yPercent: -50 });
      gsap.set(be, { x: rBe1.left, y: rBe1.top, opacity: 0 });
      gsap.set(discWrap, { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(discChars, { scaleX: 0.62, y: 14, opacity: 0 });
      gsap.set(desWrap, { opacity: 1 });
      gsap.set(desChars, { opacity: 0, y: 18, skewX: -12, x: -16 });
      gsap.set(chosWrap, { opacity: 1 });
      gsap.set(chosChars, {
        opacity: 0,
        scale: 1.08,
        x: (i: number) => (i - (CHOSEN.length - 1) / 2) * 18,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failSafe);
          finishIntro();
        },
      });
      masterTl = tl;

      // === SCENE 01 — THE SPARK (0.00 -> 0.28s) ===
      tl.to(dot, { scale: 1, opacity: 1, duration: 0.14, ease: 'back.out(2.2)' }, 0)
        .fromTo(
          pulse,
          { scale: 0.35, opacity: 0.75 },
          { scale: 2.1, opacity: 0, duration: 0.26, ease: 'power2.out' },
          0.06
        )
        .to(dot, { scaleX: 1.38, scaleY: 0.68, duration: 0.06, ease: 'power2.in' }, 0.14)
        .to(dot, { scaleX: 1, scaleY: 1, duration: 0.06, ease: 'power2.out' }, 0.2);

      // === SCENE 02 — BE DISCOVERED (0.28 -> 0.92s) ===
      // Dot rockets left->right across baseline with ink velocity stretch, slicing open "discovered"
      tl.to(be, { opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.26)
        .to(dot, { left: rDisc.left - 8, top: rDisc.bottom - 12, duration: 0.08, ease: 'power2.in' }, 0.24)
        .to(
          dot,
          {
            left: rDisc.right + 16,
            top: rDisc.bottom - 12,
            scaleX: 2.8,
            scaleY: 0.56,
            duration: 0.44,
            ease: 'power3.inOut',
          },
          0.32
        )
        .to(dot, { scaleX: 0.82, scaleY: 1.18, duration: 0.08, ease: 'power2.out' }, 0.74)
        .to(dot, { scaleX: 1, scaleY: 1, duration: 0.08, ease: 'power2.out' }, 0.82)
        .to(
          discWrap,
          { clipPath: 'inset(-20% 0% -20% 0%)', duration: 0.42, ease: 'power3.inOut' },
          0.32
        )
        .to(
          discChars,
          {
            scaleX: 1,
            y: 0,
            opacity: 1,
            stagger: 0.024,
            duration: 0.3,
            ease: 'power3.out',
          },
          0.32
        );

      // === SCENE 03 — BE DESIRED (0.92 -> 1.58s) ===
      // Discovered letters peel toward orb; orb swells and curves italic serif "desired" via magnetic gravity
      tl.to(
        discChars,
        {
          scaleX: 0.7,
          y: -14,
          x: 18,
          opacity: 0,
          stagger: 0.012,
          duration: 0.2,
          ease: 'power2.in',
        },
        0.9
      )
        .to(be, { x: rBe2.left, y: rBe2.top, duration: 0.36, ease: 'power3.inOut' }, 0.94)
        .to(
          dot,
          {
            left: rDes.right + 20,
            top: rDes.top + rDes.height * 0.44,
            width: 24,
            height: 24,
            duration: 0.38,
            ease: 'power3.inOut',
          },
          0.92
        )
        .to(
          desChars,
          {
            opacity: 1,
            y: 0,
            x: (i: number) => 2 + i * 1.4,
            skewX: -6,
            stagger: 0.022,
            duration: 0.32,
            ease: 'back.out(1.4)',
          },
          1.0
        )
        .to(
          desChars,
          {
            x: 0,
            skewX: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          1.3
        );

      // === SCENE 04 — BE CHOSEN (1.58 -> 2.22s) ===
      // Desired drops seamlessly; bold letters converge inward tightly; orb snaps cleanly onto period anchor
      tl.to(
        desChars,
        {
          opacity: 0,
          y: -12,
          skewX: 4,
          stagger: 0.01,
          duration: 0.16,
          ease: 'power2.in',
        },
        1.54
      )
        .to(be, { x: rBe3.left, y: rBe3.top, duration: 0.3, ease: 'power3.out' }, 1.56)
        .to(
          chosChars,
          {
            opacity: 1,
            x: 0,
            scale: 1,
            stagger: { amount: 0.14, from: 'edges' },
            duration: 0.34,
            ease: 'power3.out',
          },
          1.62
        )
        .to(
          dot,
          {
            left: punctX,
            top: punctY,
            width: punctSize,
            height: punctSize,
            duration: 0.34,
            ease: 'back.out(1.4)',
          },
          1.64
        )
        .to(be, { x: rBe3.left - 3, duration: 0.06, ease: 'power2.out' }, 1.94)
        .to(be, { x: rBe3.left, duration: 0.14, ease: 'power2.out' }, 2.0);

      // === SCENE 05 — WITH CLIQOVER (2.22 -> 2.82s) ===
      // Crimson punctuation swells radially FROM exact period anchor to swallow the viewport
      tl.set(portal, { left: punctX, top: punctY, width: punctSize, height: punctSize, opacity: 1 }, 2.2)
        .set(dot, { opacity: 0 }, 2.21)
        .to(
          portal,
          {
            left: cx,
            top: cy,
            width: fullDiag,
            height: fullDiag,
            duration: 0.42,
            ease: 'power3.inOut',
          },
          2.2
        )
        .to([be, chosWrap], { opacity: 0, duration: 0.16, ease: 'power2.in' }, 2.22)
        .fromTo(
          brand,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out' },
          2.36
        )
        .fromTo(withEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 2.36)
        .fromTo(wm, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, ease: 'power3.out' }, 2.4)
        .fromTo(
          ptr,
          { x: -16, y: 12, rotation: -14, opacity: 0 },
          { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.28, ease: 'back.out(1.6)' },
          2.44
        );

      // === SCENE 06 — SEAMLESS HERO TRANSFORMATION (2.82 -> 3.55s) ===
      // Expose real #hero behind the full-screen crimson portal, cross-fade liquid sphere texture inside portal,
      // then arc along a curved trajectory directly into #hero .hero__stage pixel-for-pixel.
      tl.set(root, { backgroundColor: 'transparent' }, 2.82)
        .to(brand, { opacity: 0, scale: 0.94, duration: 0.18, ease: 'power2.in' }, 2.8)
        .to(portalImg, { opacity: 1, duration: 0.28, ease: 'power2.out' }, 2.82)
        .to(
          portal,
          {
            keyframes: [
              {
                left: cx + (targetCx - cx) * 0.42 - vw * 0.04,
                top: cy + (targetCy - cy) * 0.35 - vh * 0.06,
                width: targetDiam * 1.48,
                height: targetDiam * 1.48,
                duration: 0.34,
                ease: 'power2.in',
              },
              {
                left: targetCx,
                top: targetCy,
                width: targetDiam,
                height: targetDiam,
                duration: 0.34,
                ease: 'power3.out',
              },
            ],
          },
          2.84
        );

      // Simultaneous hero emergence around the travelling orb
      if (heroGlyphs) {
        tl.to(heroGlyphs, { yPercent: 0, opacity: 1, duration: 0.56, ease: 'power3.out' }, 2.94);
      }
      if (heroLead) {
        tl.to(heroLead, { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' }, 3.0);
      }
      if (heroLink) {
        tl.to(heroLink, { y: 0, opacity: 1, duration: 0.44, ease: 'power3.out' }, 3.09);
      }
      if (navEl) {
        tl.to(navEl, { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' }, 3.02);
      }
      if (heroOrbit) {
        tl.to(heroOrbit, { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' }, 3.08);
      }
      if (heroMoon) {
        tl.to(heroMoon, { scale: 1, opacity: 1, duration: 0.36, ease: 'back.out(1.8)' }, 3.16);
      }
      // Exact pixel lock handoff: zero cut, zero texture reset
      if (heroStage) {
        tl.set(heroStage, { opacity: 1 }, 3.5);
      }
      tl.to(portal, { opacity: 0, duration: 0.08, ease: 'none' }, 3.52);
    };

    const fontsTimeout = window.setTimeout(runTimeline, 280);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          window.clearTimeout(fontsTimeout);
          if (!masterTl) runTimeline();
        })
        .catch(() => {
          window.clearTimeout(fontsTimeout);
          if (!masterTl) runTimeline();
        });
    } else {
      window.clearTimeout(fontsTimeout);
      runTimeline();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fontsTimeout);
      window.clearTimeout(failSafe);
      masterTl?.kill();
    };
  }, []);

  return (
    <div ref={rootRef} id="intro" aria-hidden="true">
      <div className="intro__stage">
        {/* Hidden measurement lockups for optical pixel-exact centering of each phrase */}
        <div className="intro__phrase">
          <span ref={beSlot1Ref} className="intro__be-slot">Be</span>
          <span ref={discWrapRef} className="intro__word intro__word--discovered">
            {DISCOVERED.map((ch, i) => (
              <span key={i} className="intro__ch">{ch}</span>
            ))}
          </span>
        </div>

        <div className="intro__phrase">
          <span ref={beSlot2Ref} className="intro__be-slot">Be</span>
          <span ref={desWrapRef} className="intro__word intro__word--desired">
            {DESIRED.map((ch, i) => (
              <span key={i} className="intro__ch">{ch}</span>
            ))}
          </span>
        </div>

        <div className="intro__phrase">
          <span ref={beSlot3Ref} className="intro__be-slot">Be</span>
          <span ref={chosWrapRef} className="intro__word intro__word--chosen">
            {CHOSEN.map((ch, i) => (
              <span key={i} className="intro__ch">{ch}</span>
            ))}
            <span ref={punctAnchorRef} className="intro__punct-anchor" />
          </span>
        </div>
      </div>

      {/* Persistent live "Be" anchor gliding continuously across the three statements */}
      <span ref={beRef} className="intro__be">Be</span>

      <span ref={pulseRef} className="intro__pulse" />
      <span ref={dotRef} className="intro__dot" />

      <div ref={portalRef} className="intro__portal">
        <img
          ref={portalImgRef}
          className="intro__portal-img"
          src="/images/hero-sphere.jpg"
          width="1200"
          height="1200"
          alt=""
        />
      </div>

      <div ref={brandRef} className="intro__brand">
        <p ref={withRef} className="intro__with">With</p>
        <span className="intro__logo-wrap">
          <img
            ref={wmRef}
            className="intro__logo-layer"
            src="/images/logo/wordmark-red.png"
            alt=""
            width={1243}
            height={283}
          />
          <img
            ref={ptrRef}
            className="intro__logo-layer"
            src="/images/logo/pointer-white.png"
            alt=""
            width={1243}
            height={283}
          />
        </span>
      </div>
    </div>
  );
}

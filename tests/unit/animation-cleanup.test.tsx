import { StrictMode } from 'react';
import { act, render } from '@testing-library/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { afterEach, describe, expect, it } from 'vitest';
import { ArrowIcon } from '../../src/components/anim/ArrowIcon';
import { GradientWipe } from '../../src/components/anim/GradientWipe';
import { ParallaxImage } from '../../src/components/anim/ParallaxImage';
import { Reveal } from '../../src/components/anim/Reveal';
import { SITE_CONTENT } from '../../src/content/content';
import { Stats } from '../../src/sections/Stats';
import { WordsCarousel } from '../../src/sections/WordsCarousel';

gsap.registerPlugin(ScrollTrigger);

describe('GSAP and ScrollTrigger StrictMode cleanup', () => {
  afterEach(() => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  });

  it('reverts every ScrollTrigger on unmount without leaking across StrictMode double-mounts', async () => {
    const initialCount = ScrollTrigger.getAll().length;

    const { unmount } = render(
      <StrictMode>
        <div>
          <Reveal>
            <p>Animated reveal block</p>
          </Reveal>
          <GradientWipe gradient="orange">
            <div>Wiped content</div>
          </GradientWipe>
          <ParallaxImage
            src="/src/assets/images/hero_summit_stage_1796747485967.jpg"
            alt="Summit stage"
            width={1600}
            height={1000}
          />
          <ArrowIcon />
          <WordsCarousel content={SITE_CONTENT.en} />
          <Stats content={SITE_CONTENT.en} locale="en" />
        </div>
      </StrictMode>
    );

    // Allow dynamic Reveal/ArrowIcon gsap imports to resolve and register triggers
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 40));
    });

    expect(ScrollTrigger.getAll().length).toBeGreaterThan(initialCount);

    unmount();

    expect(ScrollTrigger.getAll().length).toBe(initialCount);
  });
});

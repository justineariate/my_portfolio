import { useEffect, useState } from 'react';
import Lanyard from './Lanyard';
import { RotatingTextRing } from './RotatingTextRing';
import { portfolio } from '../data/portfolio';
import { composeCardFace } from '../lib/cardFace';

export function Hero() {
  const [faceImage, setFaceImage] = useState(portfolio.portrait);

  useEffect(() => {
    let alive = true;
    composeCardFace().then((url) => {
      if (alive) setFaceImage(url);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center pt-24 md:pt-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-16">
        {/* Left: draggable 3D lanyard */}
        <div className="flex flex-col items-center md:items-start">
          <div className="relative h-[560px] w-full max-w-[520px] sm:h-[620px] md:h-[680px]">
            <RotatingTextRing className="pointer-events-auto absolute left-0 top-2 z-10 h-32 w-32 sm:h-36 sm:w-36" />
            <Lanyard
              frontImage={faceImage}
              backImage={faceImage}
              cardColor="#eceef1"
              orientation="portrait"
              finish="glossy"
              strapColor="#111111"
              metal="silver"
              size={0.6}
              strapLength={0.62}
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Right: intro */}
        <div className="max-w-xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            Introduction
          </p>

          <h1 className="mb-8 text-[2.35rem] font-bold leading-[1.16] tracking-tight text-foreground md:text-[2.75rem]">
            <span className="text-neutral-300 dark:text-neutral-600">
              I'm a Information Technology
            </span>{' '}
            Student
          </h1>

          <div className="space-y-5 text-[0.98rem] leading-relaxed text-neutral-500 dark:text-neutral-400">
            <p>
              I build digital solutions that turn ideas into practical
              experiences. From AI-powered food discovery applications to
              web-based management systems and hardware-integrated projects, I
              enjoy exploring how technology can solve everyday problems and
              make people's lives easier.
            </p>
            <p>
              My work focuses on application development, AI integration,
              database management, and creating user-friendly digital
              experiences. I believe technology should not just work—it should
              be intuitive, accessible, and meaningful to the people who use it.
            </p>
            {/* <p>
              Currently studying at Manchester while building the next
              generation of intelligent applications. Always excited to
              collaborate on projects that push boundaries.
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}

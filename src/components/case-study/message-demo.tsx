"use client";

import { useAnimate } from "motion/react";
import { useCallback } from "react";
import { useStory } from "@/components/motion/use-story";
import { VideoControl } from "@/components/ui/video-control";
import { cn } from "@/lib/cn";
import { DURATION, EASE, RISE, RISE_FROM, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";

const STATES = [
  { title: "Sent", text: "Saved to the database, then passed to everyone in the chat." },
  { title: "Delivered", text: "The other person’s app confirms it arrived." },
  { title: "Read", text: "They open the chat, and you see it." },
];

/** When each part happens, in steps of STAGGER.step. The whole story takes under five seconds. */
const AT = { typing: 0, sent: 2, travel: 2.6, delivered: 4, read: 6 } as const;

/**
 * Hey's message states as a picture: you type, the message crosses to the other screen, and
 * its state moves from sent to delivered to read. An illustration of the design, not a
 * recording. It plays once in view, with a Replay button; the list under it says the same in
 * words, so the screens are hidden from assistive tech.
 */
export function MessageDemo({ text, caption }: { text: string; caption: string }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  const play = useCallback(() => {
    const root = scope.current;
    if (!root) return;
    const one = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const all = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`));
    const bubbles = [one("mine"), one("theirs")];
    const fills = all("fill");
    const texts = all("text");
    const states = all("state");

    if (prefersReducedMotion()) {
      animate([...bubbles, ...texts], { y: 0 }, { duration: 0 });
      animate(
        [...bubbles, ...fills, ...texts, states[2]],
        { opacity: [0, 1] },
        { duration: DURATION.reduced, ease: EASE },
      );
      return;
    }

    const at = (moment: keyof typeof AT) => AT[moment] * STAGGER.step;
    const rise = { opacity: [0, 1], y: [RISE, 0] };
    const show = { opacity: [0, 1] };
    const quick = { duration: DURATION.fast, ease: EASE };

    // Typing shows on the other screen until the message is sent.
    const typing = at("sent");
    animate(
      one("typing"),
      { opacity: [0, 1, 1, 0] },
      { duration: typing, times: [0, 0.15, 0.9, 1], ease: EASE },
    );

    animate(bubbles[0], rise, { duration: DURATION.base, ease: EASE, delay: at("sent") });
    animate(bubbles[1], rise, { duration: DURATION.base, ease: EASE, delay: at("delivered") });

    const box = root.querySelector("[data-part=screens]")!.getBoundingClientRect();
    const middle = (element: HTMLElement) => {
      // Where the bubble rests, whatever its transform is now.
      const left = element.offsetLeft + element.offsetWidth / 2;
      return { x: left - 6, y: element.offsetTop + element.offsetHeight / 2 - 6 };
    };
    const [from, to] = bubbles.map(middle);
    if (box.width > 0) {
      animate(
        one("packet"),
        { x: [from.x, to.x], y: [from.y, to.y], opacity: [0, 1, 1, 0] },
        {
          duration: at("delivered") - at("travel"),
          delay: at("travel"),
          ease: EASE,
          opacity: { times: [0, 0.1, 0.9, 1], duration: at("delivered") - at("travel"), delay: at("travel") },
        },
      );
    }

    (["sent", "delivered", "read"] as const).forEach((moment, index) => {
      const delay = at(moment);
      animate(fills[index], show, { ...quick, delay });
      animate(texts[index], rise, { duration: DURATION.base, ease: EASE, delay });
      // One state replaces the next under the bubble; "Read" stays.
      const next = (["delivered", "read"] as const)[index];
      if (next) {
        const length = at(next) - delay;
        animate(states[index], { opacity: [0, 1, 1, 0] }, { duration: length, delay, times: [0, 0.1, 0.95, 1] });
      } else {
        animate(states[index], show, { ...quick, delay });
      }
    });
  }, [animate, scope]);

  useStory(scope, play);

  return (
    <figure className="col-span-full my-6 lg:col-span-10 lg:col-start-3">
      <div ref={scope}>
        <div data-part="screens" aria-hidden="true" className="relative grid grid-cols-2 gap-4 md:gap-12">
          <Screen name="You">
            <div data-part="mine" data-motion style={RISE_FROM} className="ml-auto w-fit max-w-[90%] bg-ink px-4 py-3 text-paper">
              <p className="type-body">{text}</p>
            </div>
            <p className="relative mt-2 h-5 type-label text-muted">
              {STATES.map(({ title }, index) => (
                <span
                  key={title}
                  data-part="state"
                  // Only the last state is part of the finished picture without JavaScript.
                  data-motion={index === STATES.length - 1 ? "" : undefined}
                  style={{ opacity: 0 }}
                  className={cn("absolute right-0", index === STATES.length - 1 && "text-accent")}
                >
                  {title}
                </span>
              ))}
            </p>
          </Screen>
          <Screen name="Your friend">
            <div data-part="theirs" data-motion style={RISE_FROM} className="w-fit max-w-[90%] border border-ink px-4 py-3">
              <p className="type-body">{text}</p>
            </div>
            <p data-part="typing" style={{ opacity: 0 }} className="mt-2 h-5 type-label text-muted">
              Typing…
            </p>
          </Screen>
          <span
            data-part="packet"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute top-0 left-0 size-3 bg-accent"
          />
        </div>
        <ol className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3">
          {STATES.map(({ title, text: meaning }, index) => (
            <li key={title} className="grid grid-cols-[48px_1fr] gap-x-5 md:block">
              <span aria-hidden="true" className="relative grid size-12 place-items-center border border-ink type-label">
                {index + 1}
                <span
                  data-part="fill"
                  data-motion
                  style={{ opacity: 0 }}
                  className={cn(
                    "absolute -inset-px grid place-items-center text-paper",
                    index === STATES.length - 1 ? "bg-accent" : "bg-ink",
                  )}
                >
                  {index + 1}
                </span>
              </span>
              <div data-part="text" data-motion style={RISE_FROM}>
                <p className="type-h3 md:mt-6">{title}</p>
                <p className="mt-2 type-body">{meaning}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted">
        <span className="min-w-0 flex-1 basis-60">{caption}</span>
        <VideoControl icon="replay" label="Replay" of="the message animation" onClick={play} className="text-ink" />
      </figcaption>
    </figure>
  );
}

/** One person's chat window. Not positioned, so its bubbles measure from the pair of screens. */
function Screen({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="border border-ink">
      <p className="flex items-center gap-2 border-b border-ink px-4 py-3 type-label">
        <span className="size-2 shrink-0 bg-accent" />
        {name}
      </p>
      <div className="min-h-48 p-4 pt-10 md:p-6 md:pt-14">{children}</div>
    </div>
  );
}

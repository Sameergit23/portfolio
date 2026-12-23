import Image from "next/image";
import { RiseInView } from "@/components/motion/rise-in-view";
import { RISE_FROM } from "@/lib/motion";
import { DemoVideo } from "./demo-video";
import type { VisualItem } from "./visuals";

type PhoneDemoProps = {
  /** The project's name, for the Pause button. */
  name: string;
  /** Silent MP4 of a phone screen in public/. */
  src: string;
  /** Its first frame, shown until it plays. */
  poster: { src: string; width: number; height: number };
  /** What the film shows. */
  label: string;
  caption: string;
  /** Short points beside the film. */
  items: VisualItem[];
};

/** A phone recording with a few short points beside it (under it on phones). */
export function PhoneDemo({ name, src, poster, label, caption, items }: PhoneDemoProps) {
  return (
    <div className="col-span-full my-6 grid gap-x-12 gap-y-10 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-center lg:col-span-10 lg:col-start-3">
      <DemoVideo video={{ src, label, caption }} name={name} className="max-w-[300px]">
        <Image
          src={poster.src}
          alt=""
          width={poster.width}
          height={poster.height}
          sizes="300px"
          className="h-auto w-full border border-ink"
        />
      </DemoVideo>
      <RiseInView>
        <ul className="grid gap-y-8">
          {items.map(({ title, text }) => (
            <li key={title} data-motion style={RISE_FROM} className="border-t border-ink pt-4">
              <p className="type-h3">{title}</p>
              <p className="mt-2 type-body">{text}</p>
            </li>
          ))}
        </ul>
      </RiseInView>
    </div>
  );
}

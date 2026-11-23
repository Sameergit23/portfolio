import { Button } from "@/components/ui/button";
import { RevealText } from "@/components/ui/reveal-text";
import { contactPage } from "@/content/contact";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** /contact › for recruiters: one line, the résumé, and where I'm open to work. */
export function HiringBlock({ className }: { className?: string }) {
  const { label, heading, line, availability } = contactPage.hiring;

  return (
    <section className={cn("border-t border-ink pt-6", className)}>
      <p className="type-label">{label}</p>
      <RevealText text={heading} className="mt-8 type-h2" />
      <p className="mt-8 type-body-lg">{line}</p>
      {/* Secondary: the form's Send button is this page's one red button. */}
      <Button
        variant="secondary"
        href={site.resume.href}
        download={site.resume.download || undefined}
        arrow={site.resume.arrow}
        className="mt-8 w-full sm:w-auto"
      >
        Download résumé
      </Button>
      <p className="mt-6">{availability}</p>
    </section>
  );
}

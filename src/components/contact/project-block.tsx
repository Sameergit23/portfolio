import { RevealText } from "@/components/ui/reveal-text";
import { contactPage } from "@/content/contact";
import { cn } from "@/lib/cn";
import { ProjectForm } from "./project-form";

const HEADING_ID = "project-form-heading";

/** /contact › for clients: the "Have a project?" heading, which also names the form. */
export function ProjectBlock({ className }: { className?: string }) {
  const { label, heading } = contactPage.project;

  return (
    <section className={cn("border-t border-ink pt-6", className)}>
      <p className="type-label">{label}</p>
      <RevealText id={HEADING_ID} text={heading} className="mt-8 type-h2" />
      <ProjectForm labelledBy={HEADING_ID} className="mt-12" />
    </section>
  );
}

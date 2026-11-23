"use client";

import { Command, defaultFilter } from "cmdk";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { usePageTransition } from "@/components/transition/page-transition";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { actions, pageKeywords } from "@/content/commands";
import { navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";
import type { PalettePost, PaletteProject } from "./command-palette";

/** One row: what search matches it by, what it shows and what it does. */
type Entry = {
  id: string;
  label: string;
  keywords: string[];
  onSelect: () => void;
  content: ReactNode;
};

type Section = { heading: string; entries: Entry[] };

/**
 * Orders the results for a search: best match first, and each group led by its best row.
 * cmdk 1.1.1 ranks rows but fails to reorder groups, so its first (selected) row could be a
 * weak match from an earlier group: "saim" picked Contact over Saim-AUS. Ranking here, with
 * cmdk's own scoring, avoids that.
 */
function rank(sections: Section[], search: string): Section[] {
  const query = search.trim();
  if (!query) return sections.filter(({ entries }) => entries.length > 0);
  return sections
    .map(({ heading, entries }) => {
      const scored = entries
        .map((entry) => ({ entry, score: defaultFilter(entry.label, query, entry.keywords) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score);
      return { heading, entries: scored.map(({ entry }) => entry), best: scored[0]?.score ?? 0 };
    })
    .filter(({ best }) => best > 0)
    .sort((a, b) => b.best - a.best);
}

const GROUP =
  "[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:type-label [&_[cmdk-group-heading]]:text-muted";
const ITEM =
  "group flex min-h-11 cursor-pointer items-center gap-4 px-4 py-2 data-[selected=true]:bg-ink data-[selected=true]:text-paper";
const MUTED = "text-muted group-data-[selected=true]:text-paper";
const NUMBER = "w-6 shrink-0 type-label";

export type PaletteCommandsProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  onClose: () => void;
  projects: PaletteProject[];
  posts: PalettePost[];
  ask: (() => void) | undefined;
  announce: (text: string, visible?: boolean) => void;
};

/**
 * The palette's search field and grouped results, built on cmdk (arrow keys, Enter, the
 * combobox and listbox roles). Loaded on its own, apart from the page: see CommandPaletteProvider.
 */
export function PaletteCommands({ inputRef, onClose, projects, posts, ask, announce }: PaletteCommandsProps) {
  const router = useRouter();
  const transition = usePageTransition();
  const { resolvedTheme, setTheme } = useTheme();
  const [search, setSearch] = useState("");
  const social = Object.fromEntries(site.social.map(({ label, href }) => [label, href]));

  // If this arrived after the dialog opened, the field wasn't there to focus yet.
  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  const go = (href: string) => {
    onClose();
    if (href === window.location.pathname) return;
    if (transition) transition.navigate(href);
    else router.push(href);
  };

  const leaveFor = (href: string) => {
    onClose();
    window.location.assign(href);
  };

  const copyEmail = async () => {
    onClose();
    try {
      await navigator.clipboard.writeText(site.email);
      announce("Email address copied", true);
    } catch {
      announce(`Couldn’t copy. The address is ${site.email}`, true);
    }
  };

  const downloadResume = () => {
    // Until public/resume.pdf exists, résumé links lead to /contact (site.resume).
    if (!site.resume.download) {
      go(site.resume.href);
      return;
    }
    onClose();
    const link = document.createElement("a");
    link.href = site.resume.href;
    link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
  };

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    onClose();
    setTheme(next);
    announce(`${next === "dark" ? "Dark" : "Light"} theme`);
  };

  const sections: Section[] = [
    {
      heading: "Pages",
      entries: navigation.map(({ number, label, href }) => ({
        id: `page:${href}`,
        label,
        keywords: pageKeywords[href] ?? [],
        onSelect: () => go(href),
        content: (
          <>
            <span className={NUMBER}>{number}</span>
            {label}
          </>
        ),
      })),
    },
    {
      heading: "Projects",
      entries: projects.map(({ slug, no, title, oneLine, tags }) => ({
        id: `project:${slug}`,
        label: title,
        keywords: [...tags, oneLine],
        onSelect: () => go(`/work/${slug}`),
        content: (
          <>
            <span className={NUMBER}>{no}</span>
            <span className="shrink-0">{title}</span>
            <span className={cn(MUTED, "ml-auto truncate")}>{oneLine}</span>
          </>
        ),
      })),
    },
    {
      heading: "Blog",
      entries: posts.map(({ slug, title, date, tags }) => ({
        id: `post:${slug}`,
        label: title,
        keywords: ["post", "note", "article", ...tags],
        onSelect: () => go(`/blog/${slug}`),
        content: (
          <>
            <span className="truncate">{title}</span>
            <span className={cn(MUTED, "ml-auto shrink-0 type-label")}>{date}</span>
          </>
        ),
      })),
    },
    {
      heading: "Actions",
      entries: [
        {
          id: "action:copy-email",
          ...actions.copyEmail,
          onSelect: copyEmail,
          content: (
            <>
              {actions.copyEmail.label}
              <span className={cn(MUTED, "ml-auto truncate type-label normal-case")}>{site.email}</span>
            </>
          ),
        },
        {
          id: "action:resume",
          ...actions.resume,
          onSelect: downloadResume,
          content: (
            <>
              {actions.resume.label}
              <ArrowIcon direction={site.resume.arrow} className="ml-auto size-3" />
            </>
          ),
        },
        {
          id: "action:theme",
          ...actions.theme,
          onSelect: toggleTheme,
          content: (
            <>
              {actions.theme.label}
              <span className={cn(MUTED, "ml-auto type-label")}>{resolvedTheme === "dark" ? "Dark" : "Light"}</span>
            </>
          ),
        },
        {
          id: "action:github",
          ...actions.github,
          onSelect: () => leaveFor(social.GitHub),
          content: (
            <>
              {actions.github.label}
              <ArrowIcon direction="up-right" className="ml-auto size-3" />
            </>
          ),
        },
        {
          id: "action:linkedin",
          ...actions.linkedin,
          onSelect: () => leaveFor(social.LinkedIn),
          content: (
            <>
              {actions.linkedin.label}
              <ArrowIcon direction="up-right" className="ml-auto size-3" />
            </>
          ),
        },
        ...(ask
          ? [
              {
                id: "action:ask",
                ...actions.ask,
                onSelect: () => {
                  onClose();
                  ask();
                },
                content: actions.ask.label,
              },
            ]
          : []),
      ],
    },
  ];

  return (
    // The results are filtered and ordered by rank() above, so cmdk's own filter is off.
    <Command label="Command palette" shouldFilter={false} loop vimBindings={false}>
      <Command.Input
        ref={inputRef}
        value={search}
        onValueChange={setSearch}
        placeholder="Type a command"
        className="h-14 w-full bg-transparent px-4 font-sans text-[18px] text-ink outline-hidden placeholder:font-mono placeholder:text-[12px] placeholder:font-medium placeholder:tracking-[0.06em] placeholder:text-muted placeholder:uppercase"
      />
      <Command.List className="max-h-[min(55vh,28rem)] scroll-py-2 overflow-y-auto overscroll-contain border-t border-ink pb-2 [scrollbar-width:thin]">
        <Command.Empty className="px-4 py-6 type-label text-muted">No results for “{search.trim()}”</Command.Empty>
        {rank(sections, search).map(({ heading, entries }) => (
          <Command.Group key={heading} heading={heading} className={GROUP}>
            {entries.map(({ id, onSelect, content }) => (
              <Command.Item key={id} value={id} onSelect={onSelect} className={ITEM}>
                {content}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
      {/* Visual key hints; the field and list already announce how they work. */}
      <p
        aria-hidden="true"
        className="flex flex-wrap gap-x-4 gap-y-1 border-t border-ink px-4 py-3 font-mono text-[11px] font-medium tracking-[0.06em] text-muted uppercase"
      >
        <span>↑↓ Move</span>
        <span>↵ Open</span>
        <span>Esc Close</span>
      </p>
    </Command>
  );
}

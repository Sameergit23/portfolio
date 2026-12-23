"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  type SyntheticEvent,
} from "react";
import { SquareLoader } from "@/components/ui/square-loader";
import { chatCopy } from "@/content/chat";
import { site } from "@/content/site";
import { HISTORY_LENGTH, MAX_QUESTION_LENGTH } from "@/lib/chat/limits";
import { lockScroll } from "@/lib/scroll-lock";
import { trapFocus } from "@/lib/trap-focus";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  /** Answers only: waiting for the first words, arriving, finished, or an error note. */
  status?: "waiting" | "streaming" | "done" | "error";
};

const hasError = (data: unknown): data is { error: string } =>
  typeof data === "object" && data !== null && typeof (data as { error?: unknown }).error === "string";

/** An answer as text, with the site's email address as a link wherever it appears. */
function withEmailLink(text: string): ReactNode[] {
  return text.split(site.email).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a key={index} href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-accent">
            {site.email}
          </a>,
          part,
        ],
  );
}

/** Show the question counter once a question gets this close to the limit. */
const COUNTER_FROM = MAX_QUESTION_LENGTH - 100;

type ChatPanelProps = {
  open: boolean;
  onClose: () => void;
  /** The "Ask about me" button, where focus goes back when nothing better is left. */
  launcherRef: RefObject<HTMLButtonElement | null>;
};

/**
 * The "Ask about me" panel: answers questions from the facts in src/content/about-me.md via
 * /api/chat. A native modal <dialog> like the menu: the page behind is inert, focus starts in
 * the question field, Tab cycles inside, Esc, Close or a click outside closes it and focus
 * goes back. Finished answers are announced to screen readers. Loaded on its own, apart from
 * the page (see AskAboutMe), and kept mounted once loaded, so the conversation survives closing.
 */
export function ChatPanel({ open, onClose, launcherRef }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const nextId = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const releaseScroll = useRef<(() => void) | null>(null);
  const pressStartedOutside = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (dialog.open) return;
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      releaseScroll.current = lockScroll();
      inputRef.current?.focus();
      return;
    }
    if (dialog.open) dialog.close();
    if (!releaseScroll.current) return;
    releaseScroll.current();
    releaseScroll.current = null;
    // Back to where focus was, unless that was inside another dialog that has since closed.
    const target = returnFocus.current;
    const usable = target?.isConnected && !target.closest("dialog:not([open])");
    (usable ? target : launcherRef.current)?.focus();
    returnFocus.current = null;
  }, [open, launcherRef]);

  // Keep the newest message in view as answers arrive.
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  const ask = async (question: string) => {
    const history = messages
      .filter(({ status, content }) => status !== "error" && content !== "")
      .map(({ role, content }) => ({ role, content }));
    const answerId = (nextId.current += 2);
    setMessages((list) => [
      ...list,
      { id: answerId - 1, role: "user", content: question },
      { id: answerId, role: "assistant", content: "", status: "waiting" },
    ]);
    setBusy(true);
    setAnnouncement("");

    const update = (patch: Partial<Message>) =>
      setMessages((list) => list.map((message) => (message.id === answerId ? { ...message, ...patch } : message)));
    const fail = (text: string) => {
      update({ content: text, status: "error" });
      setAnnouncement(text);
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...history, { role: "user", content: question }].slice(-HISTORY_LENGTH),
        }),
      });
      if (!response.ok || !response.body) {
        const data: unknown = await response.json().catch(() => null);
        fail(hasError(data) ? data.error : chatCopy.errors.unavailable);
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        update({ content: answer, status: "streaming" });
      }
      answer += decoder.decode();
      if (!answer.trim()) {
        fail(chatCopy.errors.unavailable);
        return;
      }
      update({ content: answer, status: "done" });
      setAnnouncement(answer);
    } catch {
      fail(chatCopy.errors.network);
    } finally {
      setBusy(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || busy) return;
    setDraft("");
    void ask(question);
  };

  const askSuggestion = (question: string) => {
    // The suggestions disappear once the conversation starts: move focus before they do.
    inputRef.current?.focus();
    void ask(question);
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault(); // Esc: close through state, so focus and scroll are restored
    onClose();
  };

  // A click outside the panel (on the dialog itself) closes it, but only when the press
  // started there too, so selecting text and releasing outside doesn't.
  const handleMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    pressStartedOutside.current = event.target === event.currentTarget;
  };
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressStartedOutside.current && event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="chat-title"
      onCancel={handleCancel}
      onClose={onClose}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onKeyDown={trapFocus}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 text-ink backdrop:bg-transparent"
    >
      {/* A full-screen sheet on phones; a 380px panel above the button from 640px. */}
      <div className="absolute inset-0 flex animate-rise-in flex-col bg-paper sm:inset-auto sm:right-page sm:bottom-6 sm:h-[min(640px,calc(100dvh-48px))] sm:w-[380px] sm:border sm:border-ink">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-ink px-4 py-2">
          <h2 id="chat-title" className="type-label">
            {chatCopy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="wipe relative inline-flex h-11 items-center gap-2 border border-ink px-4 type-label transition-colors hover:text-paper"
          >
            Close<span className="sr-only"> chat</span>
            <span aria-hidden="true" className="turn-on-hover">
              ×
            </span>
          </button>
        </header>

        <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 [scrollbar-width:thin]">
          {messages.length === 0 ? (
            <>
              <p className="text-muted">{chatCopy.intro}</p>
              <ul className="mt-6 flex flex-col gap-2">
                {chatCopy.suggestions.map((question) => (
                  <li key={question}>
                    <button
                      type="button"
                      onClick={() => askSuggestion(question)}
                      className="wipe relative flex min-h-11 w-full items-center border border-ink px-4 py-2 text-left transition-colors hover:text-paper"
                    >
                      {question}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <ol className="flex flex-col gap-4">
              {messages.map((message) =>
                message.role === "user" ? (
                  <li
                    key={message.id}
                    className="ml-auto max-w-[85%] bg-ink px-4 py-3 break-words whitespace-pre-wrap text-paper"
                  >
                    {message.content}
                  </li>
                ) : (
                  <li key={message.id} className="break-words whitespace-pre-wrap">
                    {message.status === "waiting" ? (
                      <span className="flex items-center gap-3 type-label text-muted">
                        <SquareLoader />
                        {chatCopy.thinking}
                      </span>
                    ) : (
                      withEmailLink(message.content)
                    )}
                  </li>
                ),
              )}
            </ol>
          )}
        </div>

        <form onSubmit={submit} className="shrink-0 border-t border-ink p-4">
          <div className="flex gap-2">
            <label htmlFor="chat-question" className="sr-only">
              {chatCopy.inputLabel}
            </label>
            {/* As on the contact form: an ink rule draws along the field while it has focus. */}
            <div className="relative min-w-0 flex-1 draw-line [--line-weight:4px]">
              <input
                ref={inputRef}
                id="chat-question"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={MAX_QUESTION_LENGTH}
                placeholder={chatCopy.placeholder}
                autoComplete="off"
                enterKeyHint="send"
                // 16px keeps phones from zooming in when the field gets focus.
                className="block h-11 w-full border border-ink bg-paper px-3 text-[16px] placeholder:text-muted"
              />
            </div>
            <button
              type="submit"
              disabled={busy || draft.trim() === ""}
              className="wipe relative h-11 shrink-0 border border-ink bg-ink px-4 type-label text-paper transition-colors wipe-paper enabled:hover:text-ink disabled:bg-surface disabled:text-muted"
            >
              {chatCopy.send}
            </button>
          </div>
          <div className="mt-3 flex items-start justify-between gap-4 font-mono text-[11px] leading-[1.4] text-muted">
            <p>
              {chatCopy.footer.before}
              <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-accent">
                {chatCopy.footer.link}
              </a>
              {chatCopy.footer.after}
            </p>
            {draft.length > COUNTER_FROM && (
              <p className="shrink-0" aria-hidden="true">
                {draft.length}/{MAX_QUESTION_LENGTH}
              </p>
            )}
          </div>
        </form>

        {/* Finished answers and errors, read out once each (not word by word as they arrive). */}
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>
    </dialog>
  );
}

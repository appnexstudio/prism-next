"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowRight, LogOut, RotateCcw } from "lucide-react";
import { PrismLogo } from "@/components/brand/PrismLogo";
import { requestPrismReply } from "@/lib/services/geminiClient";

const SUGGESTED_PROMPTS = [
  "Design a color palette for a Gen Z fitness app",
  "PRD analysis: Checkout flow optimization",
  "Accessibility scan for navigation patterns",
  "Generate persona goals for a SaaS founder",
];

const MAX_INPUT_CHARS = 2000;

function chatReducer(state, action) {
  switch (action.type) {
    case "append":
      return [...state, action.message];
    case "replace":
      return action.messages;
    default:
      return state;
  }
}

export function ChatView({ user }) {
  const [messages, dispatch] = useReducer(chatReducer, []);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [pendingHistory, setPendingHistory] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, errorText]);

  const resizeTextarea = (element) => {
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 160)}px`;
  };

  const submitHistory = async (history, nextInput = "") => {
    if (!history.length || loading) return;

    setErrorText("");
    setPendingHistory(history);
    setInput(nextInput);
    resizeTextarea(textareaRef.current);
    dispatch({ type: "replace", messages: history });
    setLoading(true);

    try {
      const reply = await requestPrismReply(history);
      dispatch({ type: "append", message: { role: "assistant", content: reply } });
      setPendingHistory(null);
    } catch (error) {
      setErrorText(mapChatError(error));
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    const history = [...messages, { role: "user", content: userText }];
    await submitHistory(history, "");
  };

  const retryLastMessage = async () => {
    if (!pendingHistory || loading) return;
    await submitHistory(pendingHistory, input);
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      window.location.assign("/");
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full pt-16">
      <div className="px-6 pt-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-violet-400/50 mb-2">Workspace session</p>
            <p className="text-white font-semibold">{user?.name || user?.email}</p>
            <p className="text-sm text-violet-300/50">Authenticated access is required to use Prism Studio.</p>
          </div>
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-violet-100 hover:bg-white/5 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 px-6 pb-40 pt-8 scroll-smooth">
        {messages.length === 0 ? (
          <div className="pt-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
              How can Prism <br />
              <span className="prism-gradient-text">help you build?</span>
            </h1>
            <p className="text-violet-400/60 mb-10 max-w-md mx-auto">
              Expert UI/UX guidance, component logic, and style architecture.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left text-sm text-violet-300 hover:bg-white/10 transition-all hover:-translate-y-0.5"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"} animate-in slide-in-from-bottom-2`}
            >
              <div className="flex items-center gap-2 mb-2 px-1 text-[10px] font-mono font-bold tracking-widest text-violet-500/60 uppercase">
                {message.role !== "user" && <PrismLogo size={18} />} {message.role === "user" ? "Architect" : "Prism"}
              </div>
              <div
                className={`max-w-[85%] px-5 py-4 rounded-2xl text-sm leading-relaxed ${
                  message.role === "user"
                    ? "bg-violet-600/10 border border-violet-500/20 text-violet-100 rounded-tr-none"
                    : "bg-white/[0.03] border border-white/5 text-violet-200 rounded-tl-none"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="animate-pulse flex gap-2 p-5 text-violet-500 font-mono text-xs uppercase tracking-widest">
            Generating Insight...
          </div>
        )}

        {errorText ? (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-sm text-rose-100 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <span>{errorText}</span>
            <button
              type="button"
              onClick={retryLastMessage}
              disabled={!pendingHistory || loading}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        ) : null}

        <div ref={bottomRef} className="h-4" />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F] to-transparent p-6 z-40">
        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500/20 to-emerald-500/20 rounded-2xl blur opacity-30 group-focus-within:opacity-100 transition duration-500" />
          <div className="relative flex items-end gap-3 bg-[#12121A] border border-white/10 p-3 rounded-2xl focus-within:border-violet-500 transition-all shadow-2xl">
            <textarea
              ref={textareaRef}
              value={input}
              maxLength={MAX_INPUT_CHARS}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Brief Prism on your design challenge..."
              rows={1}
              className="flex-1 bg-transparent border-none outline-none text-violet-50 placeholder:text-violet-400/30 text-sm py-2 px-2 resize-none max-h-40"
              onInput={(event) => resizeTextarea(event.target)}
            />
            <button
              type="button"
              disabled={!input.trim() || loading}
              onClick={() => sendMessage()}
              className="shrink-0 w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-30 transition-all shadow-lg shadow-violet-500/20"
              aria-label="Send message"
            >
              <ArrowRight className="text-white w-5 h-5" />
            </button>
          </div>
          <div className="mt-2 text-right text-xs text-violet-400/40">
            {input.length}/{MAX_INPUT_CHARS}
          </div>
        </div>
      </div>
    </div>
  );
}

function mapChatError(error) {
  if (error?.code === "authentication_required") {
    return "Your session expired. Sign in again to continue.";
  }

  if (error?.code === "rate_limit_exceeded") {
    return "You are sending messages too quickly. Wait a moment and retry.";
  }

  if (error?.code === "invalid_message_content") {
    return "Your message is too long or empty. Shorten it and try again.";
  }

  return "Prism could not reach the model right now. Your message is still here, and you can retry.";
}

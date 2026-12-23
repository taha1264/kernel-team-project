import { Fragment, useEffect, useRef, useState } from "react";
import { Check, MessageSquare, Send, UserPlus } from "react-feather";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

import { getAutoComplete } from "../../../../services/api/get-data/GetTicket";
import { patchSeenMessage } from "../../../../services/api/patch-data/PatchTickets";
import { postSendMessageUser } from "../../../../services/api/post-data/PostTickets";
import chatBg from "../../../../assets/chat-bg.svg";

const ChatLog = ({ ticketData }) => {

  const { t, i18n } = useTranslation()
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US"

  const queryClient = useQueryClient();
  const chatArea = useRef(null);

  const ticketMessages = ticketData?.ticketMessages;
  const messages = ticketMessages ?? [];
  const isDone = ticketData?.isDone;

  const [msg, setMsg] = useState("");

  const lastWord = msg.split(/\s+/).pop();

  const autoComplete = useQuery({
    queryKey: ["autoComplete", lastWord],
    queryFn: () => getAutoComplete(lastWord),
    enabled: lastWord.length > 0,
  });
  const autoCompleteData = autoComplete?.data?.data;

  useEffect(() => {
    const el = chatArea.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [ticketMessages]);

  const seenMessage = useMutation({
    mutationFn: patchSeenMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    retry: false,
  });

  useEffect(() => {
    ticketMessages?.forEach((m) => {
      if (m.IsSeen === false && m.isSupport === true) {
        seenMessage.mutate(m.id);
      }
    });
  }, [ticketMessages]);

  const sendMessage = useMutation({
    mutationFn: postSendMessageUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticketDetails"] });
    },
    onError: (error) => toast.error(error?.message ?? String(error)),
  });

  const handleSendMsg = (e) => {
    e.preventDefault();
    if (msg.trim().length) {
      sendMessage.mutate({ text: msg, ticketId: ticketData.id });
      setMsg("");
    }
  };

  const pickSuggestion = (text) => {
    setMsg(msg.replace(/\S*$/, text + " "));
  };

  const dayKey = (date) => new Date(date).toDateString();

  const formatDay = (date) =>
    new Date(date).toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
      numberingSystem: "latn",
    });

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      numberingSystem: "latn",
    });

  const renderMessages = () =>
    messages.map((m, i) => {
      const prev = messages[i - 1];
      const next = messages[i + 1];

      const isMine = !m.isSupport;
      const newDay = !prev || dayKey(prev.insertDate) !== dayKey(m.insertDate);
      const startsGroup = newDay || prev.isSupport !== m.isSupport;
      const endsGroup =
        !next ||
        next.isSupport !== m.isSupport ||
        dayKey(next.insertDate) !== dayKey(m.insertDate);

      return (
        <Fragment key={m.id ?? i}>
          {newDay && (
            <div className="flex justify-center my-3">
              <span className="rounded-full bg-white/90 dark:bg-gray-800/90 px-3 py-1 text-xs text-(--color-body) dark:text-gray-400 shadow-sm">
                {formatDay(m.insertDate)}
              </span>
            </div>
          )}

          <div
            className={`flex ${isMine ? "justify-end" : "justify-start"} ${
              startsGroup && !newDay ? "mt-3" : "mt-1"
            }`}
          >
            <div
              className={`
                max-w-[85%] sm:max-w-[70%] rounded-2xl px-3.5 py-2 shadow-sm
                text-[15px] leading-7
                ${
                  isMine
                    ? "bg-(--color-primary) text-white"
                    : "bg-white text-(--color-heading) dark:bg-gray-800 dark:text-(--text-NightMode)"
                }
                ${endsGroup ? (isMine ? "rounded-ee-md" : "rounded-es-md") : ""}
              `}
            >
              <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>

              <div
                className={`mt-0.5 flex items-center justify-end gap-1 text-[11px] ${
                  isMine ? "text-white/70" : "text-(--color-body2) dark:text-gray-400"
                }`}
              >
                <span dir="ltr">{formatTime(m.insertDate)}</span>

                {isMine && (
                  <span className="inline-flex text-white" aria-hidden="true">
                    <Check size={14} className={m.IsSeen ? "" : "opacity-60"} />
                    {m.IsSeen && <Check size={14} className="-ms-2.5" />}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Fragment>
      );
    });

  const showSuggestions = !isDone && autoCompleteData?.length > 0;

  return (
    <section className="flex h-[calc(100dvh-11rem)] min-h-[28rem] w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900">

      {/* header */}
      <header className="flex items-center gap-3 border-b border-black/5 bg-white px-4 py-3 dark:border-white/10 dark:bg-gray-900">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--color-primary) text-white">
          <UserPlus size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="font-semibold text-(--color-heading) dark:text-(--text-NightMode)">
            {t("panelTickets.text2")}
          </div>
          <p className="truncate text-sm text-(--color-body) dark:text-gray-400">
            {ticketData?.problem}
          </p>
        </div>

        {isDone && (
          <span className="shrink-0 rounded-full bg-red-100 px-3 py-1 text-xs text-red-600 dark:bg-red-500/15 dark:text-red-300">
            {t("panelTickets.button.textClose1")}
          </span>
        )}
      </header>

      {/* messages */}
      <div className="relative min-h-0 flex-1 bg-slate-50 dark:bg-gray-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] dark:opacity-[0.06]"
          style={{ backgroundImage: `url(${chatBg})`, backgroundSize: "210px" }}
        />

        <div
          ref={chatArea}
          className="my-scroll relative flex h-full flex-col overflow-y-auto px-3 py-4 sm:px-5"
        >
          <div className="mx-auto mb-4 w-full max-w-md rounded-2xl bg-(--color-primary-soft) px-4 py-3 text-center">
            <h4 className="font-semibold text-(--color-heading) dark:text-(--text-NightMode) [overflow-wrap:anywhere]">
              {ticketData?.problem}
            </h4>
            {ticketData?.describe && (
              <p className="mt-1 text-sm leading-6 text-(--color-body) dark:text-gray-300 [overflow-wrap:anywhere]">
                {ticketData.describe}
              </p>
            )}
          </div>

          {messages.length > 0 ? (
            renderMessages()
          ) : (
            <div className="m-auto flex flex-col items-center gap-3 py-10 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-(--color-primary-soft) text-(--color-primary)">
                <MessageSquare size={40} />
              </div>
              <p className="text-(--color-body) dark:text-gray-300">
                {t("panelTickets.text3")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* input */}
      <form
        onSubmit={handleSendMsg}
        className="flex items-center gap-2 border-t border-black/5 bg-white px-3 py-3 dark:border-white/10 dark:bg-gray-900 sm:px-4"
      >
        <div className="relative flex-1">
          {showSuggestions && (
            <ul className="my-scroll absolute bottom-full z-10 mb-2 max-h-48 w-full overflow-y-auto rounded-2xl border border-black/5 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-gray-800">
              {autoCompleteData.map((item, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pickSuggestion(item.text)}
                    className="w-full cursor-pointer rounded-xl px-3 py-2 text-start text-sm text-(--color-heading) transition-colors hover:bg-(--color-background3) dark:text-(--text-NightMode) dark:hover:bg-gray-700"
                  >
                    {item.text}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <input
            value={msg}
            disabled={isDone}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={
              isDone ? t("panelTickets.input.text1") : t("panelTickets.input.text2")
            }
            className="h-11 w-full rounded-full bg-(--color-background2) px-5 text-sm text-(--color-heading) outline-none transition-shadow placeholder:text-(--color-body2) focus:ring-2 focus:ring-(--color-primary-soft) disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-800 dark:text-(--text-NightMode) dark:placeholder:text-gray-500"
          />
        </div>

        <button
          type="submit"
          disabled={sendMessage.isPending || isDone || !msg.trim()}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-(--color-primary) text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sendMessage.isPending ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <Send size={18} className="rtl:-scale-x-100" />
          )}
        </button>
      </form>
    </section>
  );
};

export default ChatLog;
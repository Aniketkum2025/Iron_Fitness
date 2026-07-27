import { useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import { adminMessages } from '../../data/data.js';

function Messages() {
  const [messages, setMessages] = useState(adminMessages);
  const [activeId, setActiveId] = useState(adminMessages[0]?.id ?? null);
  const [reply, setReply] = useState('');

  const active = messages.find((message) => message.id === activeId) ?? null;
  const unreadCount = messages.filter((message) => !message.read).length;

  const openMessage = (id) => {
    setActiveId(id);
    setReply('');
    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, read: true } : message))
    );
  };

  const remove = (id) => {
    setMessages((current) => current.filter((message) => message.id !== id));
    if (activeId === id) setActiveId(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr]">
      {/* Inbox list */}
      <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <h3 className="font-bold text-white">Inbox</h3>
          <span className="rounded-full bg-[#E02D00] px-2.5 py-0.5 text-[10px] font-bold text-white">
            {unreadCount} new
          </span>
        </div>

        <ul className="max-h-[60vh] divide-y divide-white/10 overflow-y-auto">
          {messages.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                onClick={() => openMessage(message.id)}
                className={`flex w-full gap-3 p-4 text-left transition ${
                  activeId === message.id ? 'bg-[#E02D00]/10' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-sm font-bold text-[#E02D00]">
                  {message.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`truncate text-sm ${message.read ? 'font-medium text-slate-300' : 'font-bold text-white'}`}>
                      {message.name}
                    </p>
                    {!message.read && <span className="h-2 w-2 shrink-0 rounded-full bg-[#E02D00]" />}
                  </div>
                  <p className="truncate text-xs font-semibold text-[#E02D00]">{message.subject}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{message.message}</p>
                </div>
              </button>
            </li>
          ))}

          {messages.length === 0 && (
            <li className="p-10 text-center text-sm text-slate-500">Inbox is empty.</li>
          )}
        </ul>
      </section>

      {/* Detail */}
      <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
        {active ? (
          <div className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-lg font-bold text-[#E02D00]">
                  {active.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{active.name}</h3>
                  <p className="text-sm text-slate-400">{active.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => remove(active.id)}
                aria-label="Delete message"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-red-500 hover:text-red-400"
              >
                <Icon name="trash" className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#E02D00]/50 bg-[#E02D00]/10 px-3 py-1 text-xs font-semibold text-[#E02D00]">
                  {active.subject}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Icon name="calendar" className="h-3.5 w-3.5" />
                  {active.date}
                </span>
                <a
                  href={`tel:${active.phone}`}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white"
                >
                  <Icon name="phone" className="h-3.5 w-3.5" />
                  {active.phone}
                </a>
              </div>

              <p className="mt-5 leading-7 text-slate-300">{active.message}</p>

              {/* Reply box */}
              <div className="mt-6">
                <label htmlFor="reply" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Reply
                </label>
                <textarea
                  id="reply"
                  rows={3}
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder={`Reply to ${active.name}…`}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
                />
                <div className="mt-3 flex justify-end gap-3">
                  <Button href={`mailto:${active.email}`} variant="ghost" size="sm" icon="mail" iconPosition="left">
                    Open in Email
                  </Button>
                  <Button size="sm" icon="arrowRight" onClick={() => setReply('')} disabled={!reply.trim()}>
                    Send Reply
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name="message" className="h-8 w-8" />
            </div>
            <p className="mt-5 text-slate-400">Select a message to read it.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Messages;

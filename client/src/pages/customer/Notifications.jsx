import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import { memberNotifications, notificationFilters } from '../../data/data.js';

const TONE_STYLES = {
  warning: 'bg-amber-500/15 text-amber-400',
  success: 'bg-emerald-500/15 text-emerald-400',
  info: 'bg-[#E02D00]/15 text-[#E02D00]',
};

function Notifications() {
  const [items, setItems] = useState(memberNotifications);
  const [filter, setFilter] = useState('All');

  const visible = useMemo(
    () => (filter === 'Unread' ? items.filter((note) => !note.read) : items),
    [items, filter]
  );

  const unreadCount = items.filter((note) => !note.read).length;

  const markAllRead = () => setItems((current) => current.map((note) => ({ ...note, read: true })));

  const toggleRead = (id) =>
    setItems((current) =>
      current.map((note) => (note.id === id ? { ...note, read: !note.read } : note))
    );

  const remove = (id) => setItems((current) => current.filter((note) => note.id !== id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
            <Icon name="bell" className="h-6 w-6" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E02D00] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Notifications</h3>
            <p className="text-sm text-slate-400">
              {unreadCount > 0 ? `${unreadCount} unread` : 'You’re all caught up'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Filter toggle */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
            {notificationFilters.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                aria-pressed={filter === option}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === option ? 'bg-[#E02D00] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-[#E02D00] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="check" className="h-4 w-4" />
            Mark all read
          </button>
        </div>
      </section>

      {/* List */}
      {visible.length > 0 ? (
        <ul className="space-y-3">
          {visible.map((note) => (
            <li
              key={note.id}
              className={`group flex items-start gap-4 rounded-2xl border p-5 backdrop-blur-sm transition ${
                note.read
                  ? 'border-white/10 bg-white/5'
                  : 'border-[#E02D00]/30 bg-[#E02D00]/[0.06]'
              }`}
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONE_STYLES[note.type]}`}>
                <Icon name={note.icon} className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-white">{note.title}</p>
                  {!note.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E02D00]" />}
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-400">{note.text}</p>
                <p className="mt-2 text-[11px] text-slate-500">{note.time}</p>
              </div>

              {/* Actions */}
              <div className="flex shrink-0 flex-col gap-2 opacity-0 transition group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => toggleRead(note.id)}
                  aria-label={note.read ? 'Mark unread' : 'Mark read'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:text-white"
                >
                  <Icon name={note.read ? 'bell' : 'check'} className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(note.id)}
                  aria-label="Delete notification"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
            <Icon name="checkCircle" className="h-8 w-8" />
          </div>
          <h4 className="mt-6 text-lg font-bold text-white">
            {filter === 'Unread' ? 'No unread notifications' : 'Nothing here yet'}
          </h4>
          <p className="mt-2 max-w-sm text-slate-400">
            {filter === 'Unread'
              ? 'You’ve read everything. Nice and tidy.'
              : 'Alerts about renewals, payments and classes will show up here.'}
          </p>
        </div>
      )}
    </div>
  );
}

export default Notifications;

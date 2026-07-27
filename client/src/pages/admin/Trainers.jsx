import { useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import { trainers as seedTrainers } from '../../data/data.js';

function AdminTrainers() {
  const [trainers, setTrainers] = useState(seedTrainers);
  const [confirm, setConfirm] = useState(null);

  const remove = (id) => {
    setTrainers((current) => current.filter((trainer) => trainer.id !== id));
    setConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-bold text-white">Coaching Team</h3>
          <p className="text-sm text-slate-400">
            {trainers.length} trainers on the roster
          </p>
        </div>
        <Button icon="userPlus" iconPosition="left" size="sm">
          Add Trainer
        </Button>
      </section>

      {/* Grid */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {trainers.map((trainer) => (
          <article
            key={trainer.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
          >
            <div className="relative h-40 overflow-hidden">
              <img
                src={trainer.img}
                alt={trainer.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full border border-[#E02D00]/60 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00] backdrop-blur-sm">
                {trainer.specialization}
              </span>
            </div>

            <div className="p-5">
              <h4 className="font-bold text-white">{trainer.name}</h4>
              <p className="mt-0.5 text-xs text-[#E02D00]">{trainer.role}</p>

              <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="award" className="h-3.5 w-3.5 text-[#E02D00]" />
                  {trainer.experience} yrs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="sparkles" className="h-3.5 w-3.5 text-[#E02D00]" />
                  {trainer.rating}
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 py-2 text-xs font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00]"
                >
                  <Icon name="edit" className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirm(trainer)}
                  aria-label={`Remove ${trainer.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Delete confirm */}
      <Modal
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title="Remove trainer?"
        subtitle={confirm?.name}
        icon="trash"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" icon="trash" iconPosition="left" onClick={() => remove(confirm.id)}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm leading-6 text-slate-400">
          This will remove <span className="font-semibold text-white">{confirm?.name}</span> from the
          public trainers page and admin roster. This can&apos;t be undone.
        </p>
      </Modal>
    </div>
  );
}

export default AdminTrainers;

import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import Pagination from '../../components/common/Pagination.jsx';
import { adminMembers, memberStatusFilters, plans } from '../../data/data.js';

const STATUS_STYLES = {
  Active: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Expired: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
  Blocked: 'border-red-500/40 bg-red-500/10 text-red-400',
};

const PAGE_SIZE = 6;
const EMPTY_MEMBER = { name: '', email: '', phone: '', plan: 'Basic' };

function Members() {
  const [members, setMembers] = useState(adminMembers);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_MEMBER);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return members.filter((member) => {
      const matchesStatus = status === 'All' || member.status === status;
      const matchesQuery =
        !term ||
        member.name.toLowerCase().includes(term) ||
        member.email.toLowerCase().includes(term) ||
        member.phone.includes(term);
      return matchesStatus && matchesQuery;
    });
  }, [members, query, status]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageSafe = Math.min(page, Math.max(totalPages, 1));
  const paged = filtered.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_MEMBER);
    setModalOpen(true);
  };

  const openEdit = (member) => {
    setEditing(member);
    setForm({ name: member.name, email: member.email, phone: member.phone, plan: member.plan });
    setModalOpen(true);
  };

  const updateField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const save = (event) => {
    event.preventDefault();
    if (editing) {
      setMembers((current) =>
        current.map((member) => (member.id === editing.id ? { ...member, ...form } : member))
      );
    } else {
      setMembers((current) => [
        {
          id: Math.max(0, ...current.map((member) => member.id)) + 1,
          status: 'Active',
          joinedOn: 'Today',
          avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=120',
          ...form,
        },
        ...current,
      ]);
    }
    setModalOpen(false);
  };

  const toggleBlock = (id) =>
    setMembers((current) =>
      current.map((member) =>
        member.id === id
          ? { ...member, status: member.status === 'Blocked' ? 'Active' : 'Blocked' }
          : member
      )
    );

  const remove = (id) => setMembers((current) => current.filter((member) => member.id !== id));

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {memberStatusFilters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setStatus(option);
                setPage(1);
              }}
              aria-pressed={status === option}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                status === option
                  ? 'border-[#E02D00] bg-[#E02D00] text-white'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-56">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search members…"
              aria-label="Search members"
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
            />
          </div>
          <Button icon="userPlus" iconPosition="left" size="sm" onClick={openAdd}>
            Add
          </Button>
        </div>
      </section>

      {/* Table */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:p-6">
        <p className="mb-4 text-sm text-slate-400">
          Showing <span className="font-semibold text-white">{filtered.length}</span> members
        </p>

        {paged.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    <th className="pb-3 pr-4">Member</th>
                    <th className="pb-3 pr-4">Phone</th>
                    <th className="pb-3 pr-4">Plan</th>
                    <th className="pb-3 pr-4">Joined</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {paged.map((member) => (
                    <tr key={member.id} className="text-sm transition hover:bg-white/5">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <img src={member.avatar} alt={member.name} className="h-9 w-9 rounded-lg object-cover" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{member.name}</p>
                            <p className="truncate text-xs text-slate-400">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-300">{member.phone}</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-slate-300">
                          {member.plan}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-slate-400">{member.joinedOn}</td>
                      <td className="py-3 pr-4">
                        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[member.status]}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(member)}
                            aria-label={`Edit ${member.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:text-white"
                          >
                            <Icon name="edit" className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleBlock(member.id)}
                            aria-label={`Block ${member.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-amber-500 hover:text-amber-400"
                          >
                            <Icon name="lock" className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(member.id)}
                            aria-label={`Delete ${member.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                          >
                            <Icon name="trash" className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <Pagination page={pageSafe} totalPages={totalPages} onChange={setPage} />
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name="users" className="h-7 w-7" />
            </div>
            <h4 className="mt-5 font-bold text-white">No members found</h4>
            <p className="mt-1 text-sm text-slate-400">Try a different search or status filter.</p>
          </div>
        )}
      </section>

      {/* Add / edit modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Member' : 'Add Member'}
        subtitle={editing ? editing.name : 'Create a new member record'}
        icon={editing ? 'edit' : 'userPlus'}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" icon="check" iconPosition="left" onClick={save}>
              {editing ? 'Save Changes' : 'Add Member'}
            </Button>
          </>
        }
      >
        <form onSubmit={save} className="space-y-4">
          <Input label="Full Name" name="name" icon="user" value={form.name} onChange={updateField('name')} required />
          <Input label="Email" name="email" type="email" icon="mail" value={form.email} onChange={updateField('email')} required />
          <Input label="Phone" name="phone" type="tel" icon="phone" value={form.phone} onChange={updateField('phone')} required />

          <div>
            <label htmlFor="member-plan" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Plan
            </label>
            <div className="relative">
              <Icon name="crown" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <select
                id="member-plan"
                value={form.plan}
                onChange={updateField('plan')}
                className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-10 text-sm text-white outline-none transition hover:border-white/20 focus:border-[#E02D00]"
              >
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.name} className="bg-black">
                    {plan.name}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Members;

'use client';

import { FormEvent, useState } from 'react';

type TeamRole = 'owner' | 'admin' | 'member';
type TeamMember = {
  id: number;
  name: string;
  email: string;
  role: TeamRole;
  status: 'active' | 'invited';
};

const INITIAL_MEMBERS: TeamMember[] = [
  { id: 1, name: 'Hau Pham', email: 'hau@owlspire.dev', role: 'owner', status: 'active' },
  { id: 2, name: 'Linh Nguyen', email: 'linh@owlspire.dev', role: 'admin', status: 'active' },
  { id: 3, name: 'An Tran', email: 'an@owlspire.dev', role: 'member', status: 'invited' },
];

type FormState = Omit<TeamMember, 'id' | 'status'>;

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  role: 'member',
};

export default function DashboardTeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    if (editingId) {
      setMembers((prev) =>
        prev.map((member) =>
          member.id === editingId ? { ...member, name: form.name, email: form.email, role: form.role } : member
        )
      );
    } else {
      const nextId = members.length ? Math.max(...members.map((m) => m.id)) + 1 : 1;
      setMembers((prev) => [...prev, { id: nextId, ...form, status: 'invited' }]);
    }

    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const onEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setForm({ name: member.name, email: member.email, role: member.role });
  };

  const onDelete = (id: number) => {
    setMembers((prev) => prev.filter((member) => member.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Team</h2>
        <p className="text-gray-500">Add, edit and delete fake members right in the table.</p>
      </div>

      <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">
            {editingId ? 'Edit member' : 'Invite member'}
          </h3>
          {editingId ? (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              Cancel edit
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Full name"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="Email"
            className="md:col-span-2 rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <select
            value={form.role}
            onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value as TeamRole }))}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
            <option value="member">Member</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          {editingId ? 'Update member' : 'Add member'}
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left font-medium px-4 py-3">Name</th>
              <th className="text-left font-medium px-4 py-3">Email</th>
              <th className="text-left font-medium px-4 py-3">Role</th>
              <th className="text-left font-medium px-4 py-3">Status</th>
              <th className="text-right font-medium px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-t border-gray-100">
                <td className="px-4 py-3 text-gray-900">{member.name}</td>
                <td className="px-4 py-3 text-gray-700">{member.email}</td>
                <td className="px-4 py-3 text-gray-700 capitalize">{member.role}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                      member.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {member.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(member)}
                      className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(member.id)}
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {members.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-gray-500" colSpan={5}>
                  No team member yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

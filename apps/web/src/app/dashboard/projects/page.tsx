'use client';

import { FormEvent, useMemo, useState } from 'react';

type ProjectStatus = 'planning' | 'active' | 'done';
type Project = {
  id: number;
  name: string;
  owner: string;
  status: ProjectStatus;
  dueDate: string;
  budget: number;
};

const INITIAL_PROJECTS: Project[] = [
  { id: 1, name: 'Website Redesign', owner: 'Linh', status: 'active', dueDate: '2026-04-30', budget: 4200 },
  { id: 2, name: 'Mobile App', owner: 'Huy', status: 'planning', dueDate: '2026-05-15', budget: 6800 },
  { id: 3, name: 'API Hardening', owner: 'An', status: 'done', dueDate: '2026-03-10', budget: 2400 },
];

type FormState = Omit<Project, 'id'>;

const EMPTY_FORM: FormState = {
  name: '',
  owner: '',
  status: 'planning',
  dueDate: '',
  budget: 0,
};

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  const totalBudget = useMemo(
    () => projects.reduce((sum, item) => sum + item.budget, 0),
    [projects]
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.owner.trim() || !form.dueDate) return;

    if (editingId) {
      setProjects((prev) => prev.map((item) => (item.id === editingId ? { id: editingId, ...form } : item)));
    } else {
      const nextId = projects.length ? Math.max(...projects.map((p) => p.id)) + 1 : 1;
      setProjects((prev) => [...prev, { id: nextId, ...form }]);
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const onEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      name: project.name,
      owner: project.owner,
      status: project.status,
      dueDate: project.dueDate,
      budget: project.budget,
    });
  };

  const onDelete = (id: number) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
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
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Projects</h2>
        <p className="text-gray-500">Fake CRUD demo with local state (no backend call).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total projects</p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">{projects.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Active projects</p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {projects.filter((p) => p.status === 'active').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total budget</p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">${totalBudget.toLocaleString()}</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">
            {editingId ? 'Edit project' : 'Add project'}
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

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Project name"
            className="md:col-span-2 rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            value={form.owner}
            onChange={(e) => setForm((prev) => ({ ...prev, owner: e.target.value }))}
            placeholder="Owner"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <select
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as ProjectStatus }))}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="planning">Planning</option>
            <option value="active">Active</option>
            <option value="done">Done</option>
          </select>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-3">
          <input
            type="number"
            min={0}
            value={form.budget}
            onChange={(e) => setForm((prev) => ({ ...prev, budget: Number(e.target.value) || 0 }))}
            placeholder="Budget"
            className="w-40 rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            {editingId ? 'Update' : 'Add project'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left font-medium px-4 py-3">Name</th>
              <th className="text-left font-medium px-4 py-3">Owner</th>
              <th className="text-left font-medium px-4 py-3">Status</th>
              <th className="text-left font-medium px-4 py-3">Due</th>
              <th className="text-left font-medium px-4 py-3">Budget</th>
              <th className="text-right font-medium px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-t border-gray-100">
                <td className="px-4 py-3 text-gray-900">{project.name}</td>
                <td className="px-4 py-3 text-gray-700">{project.owner}</td>
                <td className="px-4 py-3 capitalize text-gray-700">{project.status}</td>
                <td className="px-4 py-3 text-gray-700">{project.dueDate}</td>
                <td className="px-4 py-3 text-gray-700">${project.budget.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(project)}
                      className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(project.id)}
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {projects.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-gray-500" colSpan={6}>
                  No project yet. Add one above.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

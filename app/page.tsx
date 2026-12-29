"use client";

import { useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

type Project = {
  id: string;
  name: string;
  tasks: Task[];
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProject, setNewProject] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("projects");
    if (saved) setProjects(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = () => {
    if (!newProject.trim()) return;
    const p: Project = {
      id: Date.now().toString(),
      name: newProject,
      tasks: [],
    };
    setProjects([...projects, p]);
    setNewProject("");
  };

  const addTask = () => {
    if (!selected || !newTask.trim()) return;
    setProjects(
      projects.map((p) =>
        p.id === selected
          ? {
              ...p,
              tasks: [
                ...p.tasks,
                { id: Date.now().toString(), title: newTask, done: false },
              ],
            }
          : p
      )
    );
    setNewTask("");
  };

  const toggleTask = (projectId: string, taskId: string) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, done: !t.done } : t
              ),
            }
          : p
      )
    );
  };

  const current = projects.find((p) => p.id === selected);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Gestão de Projetos</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <div className="flex gap-2 mb-4">
            <input
              value={newProject}
              onChange={(e) => setNewProject(e.target.value)}
              placeholder="Novo projeto"
              className="flex-1 border px-3 py-2 rounded text-sm"
            />
            <button onClick={addProject} className="bg-black text-white px-3 py-2 rounded text-sm">
              +
            </button>
          </div>

          <ul className="space-y-2">
            {projects.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => setSelected(p.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm ${
                    selected === p.id ? "bg-blue-100" : "bg-white hover:bg-gray-50"
                  }`}
                >
                  {p.name} ({p.tasks.filter((t) => !t.done).length})
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          {current ? (
            <>
              <h2 className="font-semibold mb-4">{current.name}</h2>
              <div className="flex gap-2 mb-4">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Nova tarefa"
                  className="flex-1 border px-3 py-2 rounded text-sm"
                />
                <button onClick={addTask} className="bg-black text-white px-3 py-2 rounded text-sm">
                  Adicionar
                </button>
              </div>

              <ul className="space-y-2">
                {current.tasks.map((t) => (
                  <li key={t.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => toggleTask(current.id, t.id)}
                    />
                    <span className={t.done ? "line-through text-gray-400" : ""}>
                      {t.title}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-gray-500">Seleciona um projeto</p>
          )}
        </div>
      </div>
    </main>
  );
}

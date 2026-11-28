"use client";

import { useEffect, useState } from "react";
import type { Student } from "@/types/domain";
import { listStudents } from "@/lib/data";
import { StudentCard } from "@/components/students/student-card";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStudents() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await listStudents();
        if (!cancelled) {
          setStudents(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar a lista de estudantes."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchStudents();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8 border-b border-slate-200 pb-4 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Estudantes — Avaliação Atitudinal
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Acompanhamento formativo, clima escolar e registros atitudinais
        </p>
      </header>

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm font-medium text-slate-600"
        >
          Carregando estudantes...
        </div>
      )}

      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800"
        >
          <p className="font-semibold">Erro ao carregar estudantes</p>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      )}

      {!isLoading && !error && students.length === 0 && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm font-medium text-slate-600"
        >
          Nenhum estudante cadastrado no momento.
        </div>
      )}

      {!isLoading && !error && students.length > 0 && (
        <section
          aria-label="Lista de estudantes"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </section>
      )}
    </main>
  );
}
import type { Student, UUID } from "@/types/domain";
import { MOCK_STUDENTS } from "./students";

const MOCK_DELAY_MS = 700;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Retorna uma cópia da lista de estudantes com latência simulada.
 */
export async function listStudents(): Promise<Student[]> {
  await delay(MOCK_DELAY_MS);
  return MOCK_STUDENTS.map((student) => ({ ...student }));
}

/**
 * Busca um estudante pelo UUID com latência simulada.
 * Retorna `null` caso o identificador não exista.
 */
export async function getStudent(id: UUID): Promise<Student | null> {
  await delay(MOCK_DELAY_MS);
  const found = MOCK_STUDENTS.find((student) => student.id === id);
  return found ? { ...found } : null;
}

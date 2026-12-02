"use client"; // the Register page will need useState and onClick, so it is a Client Component

// 4. REGISTER  →  URL: /registration/register
// STEP 12: Drop button (remove the course and give the seat back)
import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "@/app/registration/data";

type Message = { text: string; ok: boolean };

// COMPONENT 1: one offered course (one line) with a Take button
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <p>
      {course.code} - {course.name} | {course.credits} cr | Prerequisite:{" "}
      {course.prereq.length === 0 ? "None" : course.prereq.join(", ")} | Seats:{" "}
      {course.enrolled} / {MAX_SEATS}{" "}
      {course.enrolled >= MAX_SEATS ? "FULL" : `(${MAX_SEATS - course.enrolled} seats left)`}{" "}
      <button onClick={() => onTake(course.code)} className="rounded border px-3">
        Take
      </button>
    </p>
  );
}

// COMPONENT 2: the registered courses panel
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold">Registered courses</h2>
      <p>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
      {registered.length === 0 && <p>No courses registered yet.</p>}
      {registered.map((c) => (
        <p key={c.code}>
          {c.code} - {c.name} ({c.credits} cr){" "}
          <button onClick={() => onDrop(c.code)} className="rounded border px-3">
            Drop
          </button>
        </p>
      ))}
    </div>
  );
}

// THE PAGE
export default function RegisterPage() {
  // STATE: courses (with the live enrolled number) and the registered courses
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  // TAKE: the 4 checks, in order: duplicate → prerequisite → seat → credit
  function takeCourse(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, ok: false });
      return;
    }

    // Rule 2: every prerequisite must be completed
    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        ok: false,
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, ok: false });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        ok: false,
      });
      return;
    }

    // All rules passed: new arrays only (no push)
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)),
    );
    setMessage({ text: `${code} registered successfully.`, ok: true });
  }

  // DROP: remove the course and give the seat back
  function dropCourse(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)),
    );
    setMessage({ text: `${code} dropped.`, ok: true });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Register Courses</h1>
      <p>
        {student.name} ({student.id})
      </p>

      {/* MESSAGE: only the latest one; green for success, red for error */}
      {message && (
        <p className={message.ok ? "text-green-600" : "text-red-600"}>{message.text}</p>
      )}
      <hr />

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={dropCourse}
      />
      <hr />

      <h2 className="text-xl font-bold">Offered courses</h2>
      {courses.map((c) => (
        <CourseRow key={c.code} course={c} onTake={takeCourse} />
      ))}
    </div>
  );
}

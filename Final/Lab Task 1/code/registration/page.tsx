// 1. HOME  →  URL: /registration  (Server Component, no "use client")
import Link from "next/link";
import { student } from "@/app/registration/data";

export default function RegistrationHomePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">AIUB Course Registration</h1>
      <p>Welcome, {student.name}</p>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>
      <hr />

      <h2 className="font-bold">The 4 rules (checked in this order)</h2>
      <p>1. No duplicate: you cannot take a course twice.</p>
      <p>2. Prerequisite: every prerequisite must be completed.</p>
      <p>3. Seat limit: a course can have at most 40 students.</p>
      <p>4. Credit limit: total credits cannot be more than 17.</p>
      <hr />

      <Link href="/registration/register" className="rounded border px-3 py-1">
        Start registration
      </Link>
    </div>
  );
}

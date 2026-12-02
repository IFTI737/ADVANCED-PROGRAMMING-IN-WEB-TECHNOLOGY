"use client"; // the Register page will need useState and onClick, so it is a Client Component

// 4. REGISTER  →  URL: /registration/register
// STEP 7: page + state + 2 components that only SHOW data (no buttons yet)
import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "@/app/registration/data";

// COMPONENT 1: one offered course (one line)
function CourseRow({ course }: { course: Course }) {
  return (
    <p>
      {course.code} - {course.name} | {course.credits} cr | Prerequisite:{" "}
      {course.prereq.length === 0 ? "None" : course.prereq.join(", ")} | Seats:{" "}
      {course.enrolled} / {MAX_SEATS}{" "}
      {course.enrolled >= MAX_SEATS ? "FULL" : `(${MAX_SEATS - course.enrolled} seats left)`}
    </p>
  );
}

// COMPONENT 2: the registered courses panel
function RegisteredList({
  registered,
  totalCredits,
}: {
  registered: Course[];
  totalCredits: number;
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
          {c.code} - {c.name} ({c.credits} cr)
        </p>
      ))}
    </div>
  );
}

// THE PAGE
export default function RegisterPage() {
  // STATE: courses (with the live enrolled number) and the registered courses
  const [courses] = useState<Course[]>(initialCourses);
  const [registered] = useState<Course[]>([]);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold">Register Courses</h1>
      <p>
        {student.name} ({student.id})
      </p>
      <hr />

      <RegisteredList registered={registered} totalCredits={totalCredits} />
      <hr />

      <h2 className="text-xl font-bold">Offered courses</h2>
      {courses.map((c) => (
        <CourseRow key={c.code} course={c} />
      ))}
    </div>
  );
}

// 2. OFFERED COURSES  →  URL: /registration/courses  (Server Component)
// Shows the starting seat numbers from data.ts
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "@/app/registration/data";

export default function CoursesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Offered Courses</h1>
      <p>Total courses: {initialCourses.length}</p>
      <hr />

      {/* LIST: one card for each course */}
      {initialCourses.map((c) => (
        <div key={c.code}>
          {/* Course codes have a space, so the URL uses a dash: CSC 2211 → CSC-2211 */}
          <h3>
            <Link href={`/registration/courses/${c.code.replace(" ", "-")}`}>
              {c.code}
            </Link>{" "}
            - {c.name}
          </h3>
          <p>Credits: {c.credits}</p>
          <p>Prerequisite: {c.prereq.length === 0 ? "None" : c.prereq.join(", ")}</p>
          <p>
            Seats: {c.enrolled} / {MAX_SEATS}{" "}
            {c.enrolled >= MAX_SEATS ? "FULL" : `(${MAX_SEATS - c.enrolled} seats left)`}
          </p>
          <hr />
        </div>
      ))}
    </div>
  );
}

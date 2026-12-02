// 3. COURSE DETAIL  →  URL: /registration/courses/CSC-2211  (Server Component)
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "@/app/registration/data";

// Needed because this project has "cacheComponents" turned on in next.config.ts:
// it lets Next.js wait for params instead of showing an error.
export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  // params is a Promise, so we await it
  const { code } = await params;

  // Find the course: "CSC 2211" with a dash instead of the space is "CSC-2211"
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  // Unknown code → show the 404 page
  if (!course) {
    notFound();
  }

  // First prerequisite the student has NOT completed (undefined if none missing)
  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1 className="text-2xl font-bold">
        {course.code} - {course.name}
      </h1>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled >= MAX_SEATS ? "FULL" : `(${MAX_SEATS - course.enrolled} seats left)`}
      </p>
      <hr />

      {/* CONDITION: eligible or not for this student */}
      <p className="font-bold">
        {missing ? `Not eligible: missing ${missing}` : "Eligible"}
      </p>
      <hr />

      <Link href="/registration/courses">← Back to courses</Link>
    </div>
  );
}

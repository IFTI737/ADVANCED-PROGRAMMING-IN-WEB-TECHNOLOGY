// Nav bar shown on every page inside /registration
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav className="flex gap-4 border-b p-4">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="p-4">{children}</main>
    </div>
  );
}

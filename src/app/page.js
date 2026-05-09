import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-5xl font-bold">CloudFrame</h1>

      <Link href="/sign-in">
        <button className="px-5 py-2 bg-black text-white rounded">
          Sign In
        </button>
      </Link>

      <Link href="/sign-up">
        <button className="px-5 py-2 bg-purple-600 text-white rounded">
          Sign Up
        </button>
      </Link>
    </main>
  );
}

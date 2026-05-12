import { currentUser } from "@clerk/nextjs/server";
import { syncUser } from "@/lib/user";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
export default async function DashboardPage() {
  const user = await currentUser();

  await syncUser(user);

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">CloudFrame Dashboard</h1>

        <UserButton />
      </div>

      <div className="border rounded-xl p-6">
        <h2 className="text-2xl font-semibold">Welcome {user.firstName}</h2>

        <p className="text-gray-500 mt-2">
          AI-powered media management platform
        </p>
      </div>
      <Link href="/media">
        <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg">
          Open Media Library
        </button>
      </Link>
      <Link href="/videos">
        <button className="mt-6 px-5 py-2 bg-purple-600 text-white rounded-lg">
          Open Video Studio
        </button>
      </Link>
    </div>
  );
}

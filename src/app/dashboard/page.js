import { UserButton } from "@clerk/nextjs";

export default function DashboardPage() {
  return (
    <div className="p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">CloudFrame Dashboard</h1>

        <UserButton />
      </div>
    </div>
  );
}

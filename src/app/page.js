import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-8">Roots App</h1>
      <div className="flex flex-col gap-4">
        <Link href="/dashboard/home">
          <button className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
            Go to Dashboard Home
          </button>
        </Link>
        <Link href="/admin-dashboard">
          <button className="px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">
            Go to Admin Dashboard
          </button>
        </Link>
        <Link href="/spoc-dashboard">
          <button className="px-6 py-3 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors">
            Go to SPOC Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}

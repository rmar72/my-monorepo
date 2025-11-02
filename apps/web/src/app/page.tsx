import { fetchUsers } from "@/lib/api";

export default async function Page() {
  const users = await fetchUsers();
  return (
    <main className="p-6">
      <h1>Users</h1>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </main>
  );
}

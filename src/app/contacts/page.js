import Link from "next/link";

export default function ContactsPage() {
  const contacts = [
    { id: "101", name: "John Smith" },
    { id: "102", name: "Jennifer Lee" },
    { id: "103", name: "Emma Brown" },
  ];

  return (
    <div>
      <h1>Contacts List</h1>

      <ul>
        {contacts.map((c) => (
          <li key={c.id}>
            <Link href={`/pages/contacts/${c.id}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

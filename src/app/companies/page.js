import Link from "next/link";

export default function CompaniesPage() {
  const companies = [
    { companyid: "555", name: "Acme Corp" },
    { companyid: "556", name: "Globex" },
  ];

  return (
    <div>
      <h1>Companies List</h1>

      <ul>
        {companies.map((c) => (
          <li key={c.companyid}>
            <Link href={`/companies/${c.companyid}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

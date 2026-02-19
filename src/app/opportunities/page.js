import Link from "next/link";

export default function OpportunitiesPage() {
  const opportunities = [
    { opportunityid: "999", name: "Deal 999" },
    { opportunityid: "1000", name: "Deal 1000" },
  ];

  return (
    <div>
      <h1>Opportunity List</h1>

      <ul>
        {opportunities.map((o) => (
          <li key={o.opportunityid}>
            <Link href={`/opportunities/${o.opportunityid}`}>{o.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

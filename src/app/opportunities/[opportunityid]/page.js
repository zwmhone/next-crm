export default async function OpportunityDetailPage({ params }) {
  const { opportunityid } = await params;

  return (
    <div>
      <h1>Opportunity Detail</h1>
      <p>Opportunity ID: {opportunityid}</p>
    </div>
  );
}

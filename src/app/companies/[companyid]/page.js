export default async function CompanyDetailPage({ params }) {
  const { companyid } = await params;

  return (
    <div>
      <h1>Company Detail</h1>
      <p>Company ID: {companyid}</p>
    </div>
  );
}

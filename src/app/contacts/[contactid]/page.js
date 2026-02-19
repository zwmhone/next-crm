export default async function ContactDetailPage({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Contact Detail</h1>
      <p>Contact ID: {contactid}</p>
    </div>
  );
}

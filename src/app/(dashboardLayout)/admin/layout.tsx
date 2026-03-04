export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div>
        <h1>Admin Dashboard Layout</h1>
      </div>
      {children}
    </>
  );
}

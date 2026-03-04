export default function PatientDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div>
        <h1>Patient Dashboard Layout</h1>
      </div>
      {children}
    </>
  );
}

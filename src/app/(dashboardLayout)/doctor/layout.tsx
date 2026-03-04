export default function DoctorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div>
        <h1>Doctor Dashboard Layout</h1>
      </div>
      {children}
    </>
  );
}

export default function CommonProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div>
        <h1>Common Protected Layout</h1>
      </div>
      {children}
    </>
  );
}

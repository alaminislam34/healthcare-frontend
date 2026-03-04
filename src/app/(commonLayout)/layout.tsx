export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div>
        <h1>Common Layout</h1>
      </div>
      {children}
    </>
  );
}

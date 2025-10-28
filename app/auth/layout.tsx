export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full w-full flex items-center justify-center bg-radial from-sky-400 to-blue-800">
      {children}
    </div>
  );
}

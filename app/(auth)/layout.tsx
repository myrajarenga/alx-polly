export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh grid place-items-center">
      <div className="w-full max-w-lg p-4">{children}</div>
    </div>
  );
}

 

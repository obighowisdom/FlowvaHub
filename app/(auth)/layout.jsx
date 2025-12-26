export default function AuthLayout({ children }) {
  return (
    <div className="fixed inset-0 min-h-screen w-full flex items-center overflow-auto justify-center bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 p-4">
      {children}
    </div>
  );
}

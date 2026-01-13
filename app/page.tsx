import ExpenseForm from "@/app/components/ExpenseForm";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Welcome to <span className="text-blue-600">homeKhata</span>
          </h1>
        </div>
      </div>

      {/* Main Form */}
      <ExpenseForm />
    </div>
  );
}

"use client";

import { useState } from "react";
import { addExpense } from "@/lib/firebase";

export default function ExpenseForm() {
  const [formData, setFormData] = useState({
    personName: "",
    materialName: "",
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    // Validation
    if (
      !formData.personName.trim() ||
      !formData.materialName.trim() ||
      !formData.amount
    ) {
      setErrorMessage("Please fill all required fields");
      setIsSubmitting(false);
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setErrorMessage("Please enter a valid amount");
      setIsSubmitting(false);
      return;
    }

    const expenseData = {
      personName: formData.personName.trim(),
      materialName: formData.materialName.trim(),
      amount: amount,
      description: formData.description.trim(),
      date: formData.date,
    };

    const result = await addExpense(expenseData);

    if (result.success) {
      setSuccessMessage("Expense added successfully!");
      setFormData({
        personName: "",
        materialName: "",
        amount: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });

      setTimeout(() => setSuccessMessage(""), 3000);
    } else {
      setErrorMessage("Failed to add expense. Please try again.");
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Add New Expense
        </h2>

        {successMessage && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg border border-green-200">
            ✅ {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
            ⚠️ {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Person Name *{" "}
                <span className="text-gray-500">(व्यक्ति का नाम)</span>
              </label>
              <input
                type="text"
                name="personName"
                value={formData.personName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Enter person's name"
              />
              <p className="mt-1 text-sm text-gray-500">
                Example: Jitendra Singh, Rabindra Singh (उदाहरण)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date * <span className="text-gray-500">(तारीख)</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Material / Item Name *{" "}
              <span className="text-gray-500">(सामान का नाम)</span>
            </label>
            <input
              type="text"
              name="materialName"
              value={formData.materialName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="What did you buy?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount (₹) * <span className="text-gray-500">(कीमत)</span>
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Enter amount in rupees"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-gray-500">(विवरण - बारे में)</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Add any details about this expense"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Saving..." : "Save (खर्च जोड़ें)"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-700 mb-3">
            Quick Tips:
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Jitendra Singh & Virendra Singh have ₹1500 monthly limit</li>
            <li>• Rabindra Singh has ₹1000 monthly limit</li>
            <li>• Limits reset on 15th and 30th of each month</li>
            <li>• Data is saved to cloud automatically</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

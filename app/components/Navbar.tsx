"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg border-b mb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600">🏠 homeKhata</h1>
            </div>

            {/* Desktop Navigation Links - Hidden on mobile */}
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                href="/"
                className="border-transparent text-gray-500 hover:text-blue-600 hover:border-blue-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/expenses"
                className="border-transparent text-gray-500 hover:text-blue-600 hover:border-blue-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                My Expenses
              </Link>
              <Link
                href="/AllFamilyExpenses"
                className="border-transparent text-gray-500 hover:text-blue-600 hover:border-blue-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                All Family Expenses
              </Link>
            </div>
          </div>

          {/* Desktop Tag - Hidden on mobile */}
          <div className="hidden sm:flex items-center">
            <div className="bg-blue-50 px-3 py-1 rounded-full">
              <span className="text-sm text-blue-600">Simple & Easy</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-200">
            <div className="pt-2 pb-3 space-y-1">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-500 transition-all"
              >
                Home
              </Link>
              <Link
                href="/expenses"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-500 transition-all"
              >
                My Expenses
              </Link>
              <Link
                href="/AllFamilyExpenses"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-500 transition-all"
              >
                All Family Expenses
              </Link>
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200">
              <div className="pl-3">
                <div className="bg-blue-50 inline-flex px-3 py-1 rounded-full">
                  <span className="text-sm text-blue-600">Simple & Easy</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

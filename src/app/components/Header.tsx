"use client";

import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useAuth,
} from "@clerk/nextjs";

export default function Header() {
  const { isLoaded } = useAuth();

  // Show loading state while Clerk is initializing
  if (!isLoaded) {
    return (
      <header className="flex justify-end items-center gap-4 p-4">
        <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </header>
    );
  }

  return (
    <header className="flex justify-end items-center gap-4 p-4">
      <SignedOut>
        <SignInButton mode="modal">
          <button className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
            Sign In
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
    </header>
  );
}

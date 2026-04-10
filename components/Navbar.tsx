import React from "react";
import ModeToggle from "./ModeToggle";
import MobileMenu from "./MobileMenu";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { Syncuser } from "@/actions/user.actions";

const Navbar =async () => {
  const user = await currentUser()
  if(user) await Syncuser();
  return (
    <nav className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <a
            href="/"
            className="text-xl font-bold text-gray-800 dark:text-white"
          >
            Socially Practise
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <ModeToggle />

            <Show when="signed-out">
              <SignInButton mode="modal" />
              <SignUpButton>
                <button className="bg-[#6c47ff] text-white rounded-full px-4 py-2">
                  Sign Up
                </button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <a href="/profile" className="text-gray-800 dark:text-white">
                Profile
              </a>
              <UserButton  />
            </Show>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-3">
            <ModeToggle />
            <MobileMenu />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

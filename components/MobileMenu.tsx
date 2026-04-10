"use client";

import React from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button>
          <Menu className="w-6 h-6 text-gray-800 dark:text-white" />
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[250px]">
        <div className="flex flex-col gap-4 mt-6">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="bg-blue-500 text-white px-3 py-2 rounded">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton>
              <button className="bg-[#6c47ff] text-white px-3 py-2 rounded">
                Sign Up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <a href="/profile">Profile</a>
            <UserButton  />
          </Show>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;

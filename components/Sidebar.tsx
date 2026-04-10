

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { currentUser } from "@clerk/nextjs/server";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { getUserbyClerkId } from "@/actions/user.actions";


const Sidebar = async () => {
  const authuser = await currentUser();
  if (!authuser) return <Unauthenticated />;
  const user = await getUserbyClerkId(authuser.id);
  if (!user) return null
  
  return (
    <div>
      <Card className="w-full shadow-lg border border-muted">
        <CardHeader className="flex items-center justify-between p-4">
          <CardTitle className="text-lg font-semibold">
            Welcome, {user.name}
          </CardTitle>
          <CardContent className="text-sm text-muted-foreground">
            <p>{user.email}</p>
          </CardContent>
        </CardHeader>
      </Card>
    </div>
  );
};


function Unauthenticated() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-md shadow-lg border border-muted">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-xl font-semibold">
            Access Restricted
          </CardTitle>
          <CardDescription>Please log in to access the sidebar</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 items-center">
          <SignInButton mode="modal">
            <button className="w-full bg-black text-white py-2 rounded-md hover:bg-black/90 transition">
              Sign In
            </button>
          </SignInButton>

          <SignUpButton>
            <button className="w-full bg-[#6c47ff] text-white py-2 rounded-md hover:bg-[#5a3de6] transition">
              Create Account
            </button>
          </SignUpButton>
        </CardContent>
      </Card>
    </div>
  );
}


export default Sidebar;


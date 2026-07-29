import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation"
import { onBoardUser } from "@/modules/auth/actions";

export default async function Home() {
  const { isAuthenticated } = await auth()

  if (!isAuthenticated) {
    return redirect("/sign-in")
  }
  await onBoardUser();

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <h1>hello world</h1>
      <UserButton fallback={<div>Loading...</div>} />
    </div>
  );
}

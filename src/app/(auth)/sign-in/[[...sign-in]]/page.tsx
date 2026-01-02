import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <main className="flex h-screen flex-col items-center justify-center p-3">
      <SignIn />
    </main>
  );
}

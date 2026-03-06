import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <SignIn
        appearance={{
          rootBox: "mx-auto",
          card: "shadow-lg",
        }}
      />
    </div>
  );
}

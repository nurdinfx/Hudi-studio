import { SignUp } from "@clerk/nextjs";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <SignUp 
        appearance={{
          elements: {
            formButtonPrimary: 'bg-purple-600 hover:bg-purple-700 text-sm normal-case',
            card: 'bg-zinc-950 border border-white/10',
            headerTitle: 'text-white',
            headerSubtitle: 'text-zinc-400',
            socialButtonsBlockButton: 'bg-white/5 border-white/10 text-white hover:bg-white/10',
            dividerLine: 'bg-white/10',
            dividerText: 'text-zinc-500',
            formFieldLabel: 'text-zinc-400',
            formFieldInput: 'bg-white/5 border-white/10 text-white',
            footerActionText: 'text-zinc-500',
            footerActionLink: 'text-purple-400 hover:text-purple-300'
          }
        }}
      />
    </div>
  );
}

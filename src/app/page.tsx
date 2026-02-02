// src/app/dashboard/page.tsx
import { stackServerApp } from "@/lib/stack";
import { LoginButton }  from "@/composants/auth/LoginButton";
import { LogoutButton } from "@/composants/auth/LogoutButton";
import { UserInfo } from "@/composants/UserInfo";
import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await stackServerApp.getUser();

    if(!user){
        return null;
    }

    await prisma.user.upsert({
        where: { stackAuthId: user.id},
        update: {
            email: user.primaryEmail || "",
            name: user.displayName || "",
            avatar: user.profileImageUrl || "",
        },
        create: {
            stackAuthId: user.id,
            email: user.primaryEmail || "",
            name: user.displayName || "",
            avatar: user.profileImageUrl || "",
        }
    })
  if (!user) {
    return (
      <>
        <h1>Bienvenue sur le tableau de bord</h1>
        <p>Vous n'êtes pas connecté.</p>
        <LoginButton />
      </>
    );
  }
  return (
    <>
    <h1>Bienvenue sur le tableau de bord</h1>
    
    </>
  );
}
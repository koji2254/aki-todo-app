import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import { getSessionUserId } from "@/app/lib/session";

export default async function LoginPage() {
  if (await getSessionUserId()) redirect("/lists");
  return <AuthForm mode="login" />;
}
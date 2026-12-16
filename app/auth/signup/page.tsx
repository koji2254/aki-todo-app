import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import { getSessionUserId } from "@/app/lib/session";

export const instant = false; // allow this page to read cookies

export default async function SignupPage() {
   if (await getSessionUserId()) redirect("/app/lists");
   
  return <AuthForm mode="signup" />;
}
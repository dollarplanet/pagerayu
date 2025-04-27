"use server";

import { currentSession } from "@/helpers/current-session";
import { redirect } from "next/navigation";

export async function backDashboardAction() {
  const session = await currentSession();

  if (!session) redirect("/");

  redirect("/invitation");
} 
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { APPLICATION_STATUSES } from "@/lib/applications";

const applicationSchema = z.object({
  companyName: z.string().trim().min(1, "Company name is required."),
  jobTitle: z.string().trim().min(1, "Job title is required."),
  jobUrl: z
    .string()
    .trim()
    .url("Enter a valid URL.")
    .optional()
    .or(z.literal("")),
  status: z.enum(APPLICATION_STATUSES),
  notes: z.string().trim().optional().or(z.literal("")),
});

export type ApplicationFormState = {
  error?: string;
};

async function requireUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    throw new Error("You must be signed in to do that.");
  }
  return { supabase, userId: data.user.id };
}

function parseFormData(formData: FormData) {
  return applicationSchema.safeParse({
    companyName: formData.get("companyName"),
    jobTitle: formData.get("jobTitle"),
    jobUrl: formData.get("jobUrl") ?? "",
    status: formData.get("status"),
    notes: formData.get("notes") ?? "",
  });
}

export async function createApplication(
  _prevState: ApplicationFormState,
  formData: FormData
): Promise<ApplicationFormState> {
  const parsed = parseFormData(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { supabase, userId } = await requireUser();

  const { error } = await supabase.from("applications").insert({
    user_id: userId,
    company_name: parsed.data.companyName,
    job_title: parsed.data.jobTitle,
    job_url: parsed.data.jobUrl || null,
    status: parsed.data.status,
    notes: parsed.data.notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/applications");
  return {};
}

export async function updateApplication(
  id: string,
  _prevState: ApplicationFormState,
  formData: FormData
): Promise<ApplicationFormState> {
  const parsed = parseFormData(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { supabase, userId } = await requireUser();

  const { error } = await supabase
    .from("applications")
    .update({
      company_name: parsed.data.companyName,
      job_title: parsed.data.jobTitle,
      job_url: parsed.data.jobUrl || null,
      status: parsed.data.status,
      notes: parsed.data.notes || null,
    })
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/applications");
  return {};
}

export async function updateApplicationStatus(id: string, status: string) {
  if (!APPLICATION_STATUSES.includes(status as (typeof APPLICATION_STATUSES)[number])) {
    return { error: "Invalid status." };
  }

  const { supabase, userId } = await requireUser();

  const { error } = await supabase
    .from("applications")
    .update({ status })
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/applications");
  return {};
}

export async function deleteApplication(id: string) {
  const { supabase, userId } = await requireUser();

  const { error } = await supabase
    .from("applications")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/applications");
  return {};
}

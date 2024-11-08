"use server";
import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { addSellerSchema } from "@/schemas/add-seller-schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { InferInput, safeParseAsync } from "valibot";

export async function addSellerAction(data: InferInput<typeof addSellerSchema>) {
  // check body
  const { success } = await safeParseAsync(addSellerSchema, data);
  if (!success) return "Data tidak valid";

  // check admin access
  const session = await currentSession();

  if (!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "SELLER_ADD")) {
    redirect("/");
  }

  // check candidate user
  const candidate = await prismaServer.user.findUnique({
    where: {
      email: data.email,
    },
    select: {
      id: true,
      role: true,
    },
  });

  if (candidate?.role === "SELLER") {
    return "Pengguna sudah menjadi seller";
  }

  if (!candidate) {
    return "Pengguna tidak ditemukan";
  }

  try {
    await prismaServer.$transaction(async (trs) => {
      // change seller status
      await trs.user.update({
        where: {
          email: data.email,
        },
        data: {
          role: "SELLER",
          sponsor: session.email,
          updatedAt: new Date(),
          sellerAt: new Date(),
        },
      });

      // add voucher
      await trs.voucherActive.create({
        data: {
          seller: candidate.id,
        },
      });
    });
  } catch {
    return "Terjadi kesalahan server";
  }

  return revalidatePath("/seller");
}
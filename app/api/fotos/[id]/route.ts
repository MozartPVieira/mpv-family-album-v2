import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log("DELETE FOTO:", id);

    await prisma.foto.delete({
      where: { id },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erro ao deletar foto:", error);

    return NextResponse.json(
      { error: "Erro ao deletar foto" },
      { status: 500 }
    );
  }
}
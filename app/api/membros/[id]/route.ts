import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// DELETE - excluir membro
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.membro.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Erro ao excluir membro" },
      { status: 500 }
    );
  }
}

// PUT - editar membro
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const membro = await prisma.membro.update({
      where: {
        id: params.id,
      },
      data: {
        nome: body.nome,
        apelido: body.apelido || null,
        cidade: body.cidade || null,
        estado: body.estado || null,
        familyId: body.familyId,
      },
    });

    return NextResponse.json(membro);
  } catch {
    return NextResponse.json(
      { error: "Erro ao atualizar membro" },
      { status: 500 }
    );
  }
}
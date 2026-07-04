import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET - listar membros
 */
export async function GET() {
  try {
    const membros = await prisma.membro.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(membros);
  } catch {
    return NextResponse.json(
      { error: "Erro ao buscar membros" },
      { status: 500 }
    );
  }
}

/**
 * POST - criar membro (PROTEÇÃO REAL contra duplicação)
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.nome || !body.familyId) {
      return NextResponse.json(
        { error: "Nome e familyId são obrigatórios" },
        { status: 400 }
      );
    }

   const membros = await prisma.membro.findMany({
  include: {
    family: true,
  },
  orderBy: {
    createdAt: "desc",
  },
});
    });

    return NextResponse.json(membro, { status: 201 });

  } catch (error: any) {
    // 🔒 captura duplicação REAL do banco
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Membro já existe nesta família" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Erro ao criar membro" },
      { status: 500 }
    );
  }
}
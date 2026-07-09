import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET - listar membros
 */
export async function GET() {
  try {
    const membros = await prisma.membro.findMany({
      include: {
        family: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(membros);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro ao buscar membros" },
      { status: 500 }
    );
  }
}

/**
 * POST - criar membro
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

    const membro = await prisma.membro.create({
      data: {
        nome: body.nome,
        apelido: body.apelido || null,
        cidade: body.cidade || null,
        estado: body.estado || null,
        familyId: body.familyId,
      },
      include: {
        family: true,
      },
    });

    return NextResponse.json(membro, {
      status: 201,
    });

  } catch (error: any) {
    console.error(error);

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
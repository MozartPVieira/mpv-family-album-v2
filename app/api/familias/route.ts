import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET - Lista todas as famílias
 */
export async function GET() {
  try {
    const familias = await prisma.family.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(familias);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro ao listar famílias." },
      { status: 500 }
    );
  }
}

/**
 * POST - Cria uma nova família
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.nome?.trim()) {
      return NextResponse.json(
        { error: "Nome é obrigatório." },
        { status: 400 }
      );
    }

    const familia = await prisma.family.create({
      data: {
        nome: body.nome.trim(),
      },
    });

    return NextResponse.json(familia, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro ao criar família." },
      { status: 500 }
    );
  }
}
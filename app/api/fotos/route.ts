import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET - listar fotos
 */
export async function GET() {
  try {
    const fotos = await prisma.foto.findMany({
      include: {
        family: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(fotos);

  } catch (error) {
    console.error("ERRO FOTOS:", error);

    return NextResponse.json(
      { error: "Erro ao buscar fotos" },
      { status: 500 }
    );
  }
}


/**
 * POST - cadastrar foto
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.titulo || !body.imagemUrl || !body.familyId) {
      return NextResponse.json(
        {
          error: "Título, imagemUrl e familyId são obrigatórios",
        },
        {
          status: 400,
        }
      );
    }

    const foto = await prisma.foto.create({
      data: {
        titulo: body.titulo,
        descricao: body.descricao || null,
        imagemUrl: body.imagemUrl,
        dataFoto: body.dataFoto
          ? new Date(body.dataFoto)
          : null,
        familyId: body.familyId,
      },
      include: {
        family: true,
      },
    });

    return NextResponse.json(foto, {
      status: 201,
    });

  } catch (error) {
    console.error("ERRO CRIAR FOTO:", error);

    return NextResponse.json(
      {
        error: "Erro ao cadastrar foto",
      },
      {
        status: 500,
      }
    );
  }
}
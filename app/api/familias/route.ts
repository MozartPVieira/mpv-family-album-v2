import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// LISTAR TODAS AS FAMÍLIAS
export async function GET() {
  const familias = await prisma.family.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(familias);
}

// CRIAR FAMÍLIA
export async function POST(req: Request) {
  const body = await req.json();

  const familia = await prisma.family.create({
    data: {
      nome: body.nome,
    },
  });

  return NextResponse.json(familia);
}
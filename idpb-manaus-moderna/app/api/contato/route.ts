import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();
  console.log("Contato recebido:", data);
  return NextResponse.json({ message: "E-mail enviado com sucesso (placeholder)" });
}

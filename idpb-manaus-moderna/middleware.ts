import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
 
export function middleware(request: NextRequest) {
  // Exemplo de proteção de rotas admin
  if (request.nextUrl.pathname.startsWith('/painel')) {
    // Adicionar lógica de verificação de sessão aqui
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/painel/:path*'],
};

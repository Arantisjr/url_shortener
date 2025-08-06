import { NextResponse } from 'next/server';
import { prisma } from '../../lib/db';

export async function GET(request, { params }) {
  const shortCode = params.path.join('/')

  try {
    const link = await prisma.link.findUnique({ 
      where: { shortCode },
      select: { originalUrl: true }
    })

    if (!link) {
      return NextResponse.json(
        { message: 'Link not found' },
        { status: 404 }
      )
    }

    await prisma.link.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } }
    })

    return NextResponse.redirect(link.originalUrl)
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    )
  }
}
import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../lib/auth';
import { prisma } from '../../lib/db';
import { generateShortCode } from '../../lib/utils';

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { originalUrl } = await request.json();
    
    // Validate URL exists
    if (!originalUrl) {
      return NextResponse.json(
        { message: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(originalUrl);
    } catch (err) {
      return NextResponse.json(
        { message: 'Invalid URL format' },
        { status: 400 }
      );
    }

    const shortCode = generateShortCode();
    const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/${shortCode}`;

    const link = await prisma.link.create({
      data: {
        originalUrl,
        shortCode,
        shortUrl, // Store the complete short URL
        userId: user.id
      },
      select: {
        id: true,
        originalUrl: true,
        shortCode: true,
        shortUrl: true,
        clicks: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return NextResponse.json(link);

  } catch (error) {
    console.error('Link creation error:', error);
    
    // Handle unique constraint violation
    if (error.code === 'P2002') {
      return NextResponse.json(
        { message: 'Short code already exists, please try again' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { 
        message: 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && {
          error: error.message
        })
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const links = await prisma.link.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        originalUrl: true,
        shortCode: true,
        shortUrl: true,
        clicks: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(links);
  } catch (error) {
    console.error('Links fetch error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch links' },
      { status: 500 }
    );
  }
}
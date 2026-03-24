"use server";

import { PrismaClient } from '@prisma/client'

// Use a global prisma instance to avoid connections exhaustion in dev
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export async function getRandomPersonas(limit: number = 10) {
  const personas = await prisma.persona.findMany({
    take: limit,
  });
  
  // Shuffle them slightly
  return personas.sort(() => 0.5 - Math.random());
}

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const personas = [
    { name: "Luna", day: 15, month: 7, bio: "Apaixonada por cristais, banhos de ervas e gatos pretos. Câncer pura intuição.", image: "https://i.pravatar.cc/300?img=1" },
    { name: "Miguel", day: 3, month: 4, bio: "Áries com ascendente em confusão. Gosto de academia e esportes radicais.", image: "https://i.pravatar.cc/300?img=11" },
    { name: "Sofia", day: 22, month: 9, bio: "Tudo na minha vida está em planilhas. Virgem com orgulho. Limpeza é fundamental.", image: "https://i.pravatar.cc/300?img=5" },
    { name: "Arthur", day: 12, month: 2, bio: "Aquário. Apenas existindo e revolucionando o nada. Me mande memes estranhos.", image: "https://i.pravatar.cc/300?img=13" },
    { name: "Isadora", day: 5, month: 11, bio: "Intensa demais pra você? Escorpião. Descubro todos os seus segredos.", image: "https://i.pravatar.cc/300?img=9" },
    { name: "Lucas", day: 25, month: 5, bio: "Gêmeos. Falo com todo mundo, mas não me apego fácil. Bora tomar um ar?", image: "https://i.pravatar.cc/300?img=15" },
    { name: "Valentina", day: 18, month: 10, bio: "Estética é tudo. Libriana indecisa, mas sempre bem vestida. Amor por arte.", image: "https://i.pravatar.cc/300?img=21" },
    { name: "Gabriel", day: 8, month: 1, bio: "Capricórnio. Trabalho, dinheiro, estabilidade. Sem tempo pra joguinhos.", image: "https://i.pravatar.cc/300?img=12" },
    { name: "Helena", day: 28, month: 2, bio: "Peixes. Vivo no mundo da lua, choro com comercial de margarina. Amor próprio e poesia.", image: "https://i.pravatar.cc/300?img=25" },
    { name: "Mateus", day: 14, month: 8, bio: "O rei chegou. Leonino com muito orgulho. Gosto de atenção e te dar a melhor experiência.", image: "https://i.pravatar.cc/300?img=33" }
  ];

  console.log('Start seeding ...');
  // Clear first if needed (optional)
  await prisma.persona.deleteMany();
  
  for (const p of personas) {
    const persona = await prisma.persona.create({
      data: p,
    });
    console.log(`Created persona with id: ${persona.id}`);
  }
  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

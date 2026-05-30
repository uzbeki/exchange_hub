import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.inquiry.createMany({
    data: [
      {
        type: "BOOKING",
        name: "Yuki Tanaka",
        email: "yuki@example.com",
        phone: "+81 90 1234 5678",
        locale: "ja",
        tourSlug: "golden-triangle",
        startDate: "2026-09",
        groupSize: 2,
        language: "ja",
        message: "9月に2人で黄金の三角形ツアーを希望しています。空き状況を教えてください。",
        source: "tour:golden-triangle",
      },
      {
        type: "CONTACT",
        name: "Emma Wilson",
        email: "emma@example.com",
        locale: "en",
        language: "en",
        status: "REPLIED",
        message:
          "Hello! We're a family of 4 visiting in October and would love a private day in Samarkand. Are you available?",
        source: "contact-page",
      },
    ],
  });

  await prisma.unmatchedQuestion.createMany({
    data: [
      { text: "do you have wifi on the tours", locale: "en", count: 3 },
      { text: "can we ride horses in the mountains", locale: "en", count: 1 },
      { text: "ベジタリアン料理はありますか", locale: "ja", count: 2 },
    ],
  });

  console.log("Seeded sample inquiries and unmatched questions.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

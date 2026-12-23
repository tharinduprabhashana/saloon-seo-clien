import { PrismaClient, Prisma, Role, Permision } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ALL } from "dns";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const userData: Prisma.UserCreateInput[] = [
  {
        email: "admin.tharindu@tmail.com",
        firstName : "admin",
        lastName : "tharindu",
        Password : "$2b$12$q4GNoTeMwTk99ogAT3odF.EnVjNnmeQYEkwbmhWqyFs/6LNu/rgKe",
        role : Role.Admin,
        permision : [Permision.ALL],
  }
];

export async function main() {
  for (const u of userData) {
    await prisma.user.create({ data: u });
  }
}

main();
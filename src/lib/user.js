import { prisma } from "./prisma";
export async function syncUser(user) {
  const existingUser = await prisma.user.findUnique({
    where: {
      clerkId: user.id,
    },
  });

  if (existingUser) return existingUser;

  const newUser = await prisma.user.create({
    data: {
      clerkId: user.id,
      email: user.emailAddresses[0].emailAddress,
      username: user.username,
      imageUrl: user.imageUrl,
    },
  });

  return newUser;
}

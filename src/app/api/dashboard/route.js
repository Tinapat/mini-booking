import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    // Stats
    const totalRooms = await prisma.room.count();
    const availableRooms = await prisma.room.count({
      where: { status: "available" },
    });
    const bookedRooms = await prisma.room.count({
      where: { status: "booked" },
    });

    const guestsToday = await prisma.booking.count({
      where: {
        checkIn: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      },
    });

    const pendingBookings = await prisma.booking.count({
      where: { status: "pending" },
    });

    // Recent Bookings (ล่าสุด 5 รายการ)
    const recentBookings = await prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        room: { select: { name: true, type: true } },
      },
    });

    return new Response(
      JSON.stringify({
        totalRooms,
        availableRooms,
        bookedRooms,
        guestsToday,
        pendingBookings,
        recentBookings,
      }),
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: "Something went wrong" }), {
      status: 500,
    });
  }
}

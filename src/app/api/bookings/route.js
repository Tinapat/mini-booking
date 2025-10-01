import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ===== GET all bookings =====
export async function GET(req) {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        room: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return new Response(JSON.stringify(bookings), { status: 200 });
  } catch (err) {
    console.error("GET /api/bookings error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

// ===== CREATE a booking =====
export async function POST(req) {
  try {
    const { fullName, roomId, checkIn, checkOut, status } = await req.json();

    if (!fullName || !roomId || !checkIn || !checkOut) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400 }
      );
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    // ตรวจสอบว่าห้องนี้มี booking ทับช่วงเวลาแล้วหรือไม่
    const existingBooking = await prisma.booking.findFirst({
      where: {
        roomId: Number(roomId),
        OR: [
          {
            checkIn: { lte: end },
            checkOut: { gte: start },
          },
        ],
      },
    });

    if (existingBooking) {
      return new Response(
        JSON.stringify({ message: "This room is already booked" }),
        { status: 409 } // <-- เปลี่ยนเป็น 409 Conflict
      );
    }

    const booking = await prisma.booking.create({
      data: {
        fullName,
        roomId: Number(roomId),
        checkIn: start,
        checkOut: end,
        status: status || "pending",
      },
    });

    return new Response(JSON.stringify(booking), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

// ===== UPDATE a booking =====
export async function PUT(req) {
  try {
    const { id, userId, roomId, checkIn, checkOut, status } = await req.json();

    if (!id) {
      return new Response(JSON.stringify({ message: "Booking ID required" }), {
        status: 400,
      });
    }

    const start = checkIn ? new Date(checkIn) : undefined;
    const end = checkOut ? new Date(checkOut) : undefined;

    // ถ้ามี roomId และ checkIn/Out ให้ตรวจสอบว่าซ้ำกับ booking อื่นหรือไม่
    if (roomId && start && end) {
      const existingBooking = await prisma.booking.findFirst({
        where: {
          roomId: Number(roomId),
          id: { not: Number(id) }, // ยกเว้น booking ตัวเอง
          OR: [
            {
              checkIn: { lte: end },
              checkOut: { gte: start },
            },
          ],
        },
      });

      if (existingBooking) {
        return new Response(
          JSON.stringify({ message: "This room is already booked" }),
          { status: 409 }
        );
      }
    }

    const booking = await prisma.booking.update({
      where: { id: Number(id) },
      data: {
        userId: userId ? Number(userId) : undefined,
        roomId: roomId ? Number(roomId) : undefined,
        checkIn: start,
        checkOut: end,
        status: status || undefined,
      },
    });

    return new Response(JSON.stringify(booking), { status: 200 });
  } catch (err) {
    console.error("PUT /api/bookings error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

// ===== DELETE a booking =====
export async function DELETE(req) {
  try {
    const { id } = await req.json();
    if (!id)
      return new Response(JSON.stringify({ message: "Booking ID required" }), {
        status: 400,
      });

    await prisma.booking.delete({ where: { id: Number(id) } });

    return new Response(
      JSON.stringify({ message: "Booking deleted successfully" }),
      { status: 200 }
    );
  } catch (err) {
    console.error("DELETE /api/bookings error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

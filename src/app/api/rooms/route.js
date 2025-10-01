import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    // ดึงข้อมูลห้องทั้งหมด
    const rooms = await prisma.room.findMany({
      include: { booking: true }, // ถ้าต้องการนับจำนวน booking ด้วย
    });
    return new Response(JSON.stringify(rooms), { status: 200 });
  } catch (err) {
    console.error("GET /api/rooms error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const { name, type, price, status } = await req.json();
    const room = await prisma.room.create({
      data: { name, type, price, status },
    });
    return new Response(JSON.stringify(room), { status: 201 });
  } catch (err) {
    console.error("POST /api/rooms error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    const { id, name, type, price, status } = await req.json();
    if (!id)
      return new Response(JSON.stringify({ message: "Room ID required" }), {
        status: 400,
      });

    const room = await prisma.room.update({
      where: { id: Number(id) },
      data: { name, type, price, status },
    });
    return new Response(JSON.stringify(room), { status: 200 });
  } catch (err) {
    console.error("PUT /api/rooms error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const { id } = await req.json();
    if (!id)
      return new Response(JSON.stringify({ message: "Room ID required" }), {
        status: 400,
      });

    await prisma.room.delete({ where: { id: Number(id) } });
    return new Response(
      JSON.stringify({ message: "Room deleted successfully" }),
      { status: 200 }
    );
  } catch (err) {
    console.error("DELETE /api/rooms error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong", error: err.message }),
      { status: 500 }
    );
  }
}

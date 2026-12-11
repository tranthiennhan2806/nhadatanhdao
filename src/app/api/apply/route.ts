
import { NextResponse } from "next/server";
import { sendToDiscord } from "@/lib/discord";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import {
  clean,
  isValidDob,
  isValidPhone,
  normalizePhone,
  safeDiscord,
} from "@/lib/validation";

export const runtime = "nodejs";

const VALID_ROLES = [
  "CTV bán bất động sản nhà phố",
  "CTV cho thuê",
  "Cả hai",
] as const;

export async function POST(req: Request) {
  try {
    // Rate limit
    if (!rateLimit(`apply:${clientIp(req)}`, 5)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Bạn gửi quá nhiều lần, vui lòng thử lại sau ít phút.",
        },
        { status: 429 },
      );
    }

    // Đọc dữ liệu
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, error: "Dữ liệu không hợp lệ." },
        { status: 400 },
      );
    }

    // Honeypot chống bot
    if (clean(body.website)) {
      return NextResponse.json({ ok: true });
    }

    // Làm sạch dữ liệu
    const fullName = clean(body.fullName, 100);
    const gender = clean(body.gender, 20);
    const dob = clean(body.dob, 10);
    const phone = normalizePhone(clean(body.phone, 20));
    const role = clean(body.role, 100);
    const area = clean(body.area, 200);

    // Kiểm tra dữ liệu
    if (fullName.length < 2) {
      return bad("Vui lòng nhập họ tên.");
    }

    if (!["Nam", "Nữ", "Khác"].includes(gender)) {
      return bad("Vui lòng chọn giới tính.");
    }

    if (!isValidDob(dob)) {
      return bad("Ngày sinh không hợp lệ (độ tuổi từ 16 đến 70).");
    }

    if (!isValidPhone(phone)) {
      return bad("Số điện thoại không hợp lệ.");
    }

    if (!VALID_ROLES.includes(role as (typeof VALID_ROLES)[number])) {
      return bad("Vui lòng chọn vai trò ứng tuyển hợp lệ.");
    }

    if (area.length < 2) {
      return bad("Vui lòng nhập khu vực muốn làm việc.");
    }

    // Định dạng ngày sinh
    const [y, m, d] = dob.split("-");

    // Gửi Discord
    await sendToDiscord({
      webhookUrl: process.env.DISCORD_WEBHOOK_RECRUIT,
      title: "🔥 ỨNG VIÊN MỚI – NHÀ ĐẤT ANH ĐÀO",
      color: 0xc99a2e,
      fields: [
        {
          name: "👤 Họ tên",
          value: safeDiscord(fullName),
          inline: true,
        },
        {
          name: "⚧ Giới tính",
          value: gender,
          inline: true,
        },
        {
          name: "🎂 Ngày sinh",
          value: `${d}/${m}/${y}`,
          inline: true,
        },
        {
          name: "📞 Số điện thoại",
          value: phone,
          inline: true,
        },
        {
          name: "💼 Vai trò ứng tuyển",
          value: safeDiscord(role),
        },
        {
          name: "📍 Khu vực muốn làm việc",
          value: safeDiscord(area),
        },
      ],
      footer: "Nhà Đất Anh Đào • Form tuyển dụng",
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[apply]", e);

    return NextResponse.json(
      {
        ok: false,
        error: "Không gửi được thông tin, vui lòng thử lại hoặc gọi hotline.",
      },
      { status: 500 },
    );
  }
}

function bad(error: string) {
  return NextResponse.json(
    { ok: false, error },
    { status: 400 },
  );
}

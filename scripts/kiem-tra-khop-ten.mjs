// Kiểm tra nhanh bộ khớp tên thư mục ảnh. Chạy trong `npm run check`.
import assert from "node:assert/strict";
import { ghepThuMucMau, timSanPham } from "./lib/khop-ten.mjs";

// Thư mục tên ngắn khít món ĐÃ BÁN, chỉ na ná món đang bán tên dài hơn:
// bằng điểm nhưng bên đã bán ít từ thừa hơn.
const dangBan = [{ hang: "Razer", ten: "Blackwidow v4 75% Pro", slug: "razer-blackwidow-v4-75-pro" }];
const daBan = [{ hang: "Razer", ten: "Blackwidow v4 75%", slug: "razer-blackwidow-v4-75" }];
const voiDangBan = timSanPham("Razer Blackwidow v4 75%", dangBan);
const voiDaBan = timSanPham("Razer Blackwidow v4 75%", daBan);
assert.equal(voiDangBan.diem, voiDaBan.diem);
assert.ok(voiDaBan.thua < voiDangBan.thua);
assert.equal(timSanPham("Razer Blackwidow v4 75% Pro", dangBan).thua, 0);

// Thư mục màu: con lỗi không được lấy chỗ của con đẹp, kể cả khi thiếu thư mục con đẹp.
const pl = (...ids) => ids.map((id) => ({ id }));
assert.deepEqual(ghepThuMucMau(["Tím", "Vàng", "Vàng (lỗi led)"], pl("tim", "vang")), ["tim", "vang", null]);
assert.deepEqual(ghepThuMucMau(["Vàng (lỗi led)", "Vàng"], pl("tim", "vang")), [null, "vang"]);
assert.deepEqual(ghepThuMucMau(["Vàng (lỗi led)"], pl("tim", "vang")), [null]);
// "M" không phải viết tắt của "...Max"
assert.deepEqual(ghepThuMucMau(["M", "Feirenzai JW Blue Max"], pl("feirenzai-jw-blue-max")), [null, "feirenzai-jw-blue-max"]);
// Tên viết tắt vẫn nhận, nhưng không được đoán khi có hai phân loại hoặc phân loại đã có thư mục.
assert.deepEqual(ghepThuMucMau(["Xanh"], pl("xanh-ho", "den")), ["xanh-ho"]);
assert.deepEqual(ghepThuMucMau(["Xanh"], pl("xanh-ho", "xanh-la")), [null]);
assert.deepEqual(ghepThuMucMau(["Xanh", "Xanh hồ"], pl("xanh-ho")), [null, "xanh-ho"]);

console.log("✓ Bộ khớp tên ảnh đúng.");

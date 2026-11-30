# Lượt nạp ảnh tự động (máy shop, 15 phút)

Task Scheduler trên máy Windows của shop chạy `scripts/tu-dong.mjs` mỗi 15
phút, NGAY TRONG thư mục dự án chính:
1. `git fetch` + `merge --ff-only origin/main` — PR merge xong thì lượt kế
   tiếp tự dùng code mới. Kéo không được thì chạy bằng code cũ, ghi ⚠ vào
   cuối `BAO CAO.txt`.
2. `sync-sheet.mjs` — lấy bảng hàng mới TRƯỚC khi nạp ảnh. Nguồn là app kho trên
   PC (xem `bang-hang-sheet.md`): app chưa mở thì lượt đó bỏ qua, báo "app kho trên
   PC đã mở chưa?". App tự bật cùng Windows (Startup/App kho Keo.vbs).
3. `nap-anh.mjs` — đọc thư mục ảnh (`thuMucAnh` trong `sync.config.json`),
   khớp tên thư mục ↔ sản phẩm, nén vào `public/products/` (cạnh dài tối
   đa 2000px, webp chất lượng 82, ~200–300KB/tấm).
4. `push.mjs --chi-anh` — kiểm tra rồi commit đúng phần ảnh/dữ liệu, đẩy `main`,
   hỏi web thật (`public/version.txt`) xem đã nhận bản mới chưa.

`thu-cong.mjs` / "Tai anh len web.bat" chạy cùng dây chuyền cho một thư mục lẻ.

## Thư mục ảnh nằm trên Google Drive
- `thuMucAnh` = `G:\My Drive\Ảnh gear`: Google Drive for desktop (chế độ
  Stream) trên PC shop và laptop, nên chủ shop thả ảnh từ máy nào cũng được.
  Lượt nạp vẫn chỉ chạy trên PC — PC tắt thì ảnh nằm trên Drive chờ.
- Thư mục phải để "Available offline" trên PC: Stream mà không offline thì ảnh
  là file ảo, đọc phải tải qua mạng — lượt nạp chậm hoặc lỗi khi mạng chập.
- Ổ G: chỉ có khi app Drive đang chạy. Lượt báo "không thấy thư mục ảnh" thì
  kiểm tra app Drive trước, đừng sửa đường dẫn.
- Dung lượng ổ G: mà Windows hiện là của ổ C: (bộ nhớ đệm), không phải hạn
  mức Drive.

## Bẫy đã gặp
- Thư mục tên ngắn ("Razer Blackwidow v4 75%", món đã bán) khớp 100% cả món đang bán
  tên dài hơn ("...75% Pro"). Bằng điểm thì so `thua` (số từ thừa, từ `timSanPham`):
  ít thừa hơn thắng, cả khi chọn đã bán/đang bán lẫn khi xếp thứ tự thư mục.
  Kiểm ở `scripts/kiem-tra-khop-ten.mjs` (02/11/2026).
- `push.mjs` gọi thẳng `next build`, nên phải tự kèm `--webpack` như `npm run build`.
  Thiếu cờ này Turbopack gục ở PostCSS, lượt nạp ảnh kẹt ở bước build (02/11/2026).
- Khoá `.dang-chay.lock` (`scripts/lib/khoa.mjs`): hai lượt chồng nhau làm kẹt
  rebase, mọi lượt sau chết. AI không chạy `push.mjs`.
- `--chi-anh` chỉ commit `public/products`, `src/data`, `public/version.txt`.
  `git add -A` sẽ cuốn code đang sửa dở lên web — vì thế AI trên máy shop làm
  trong git worktree riêng.
- Rebase dở dang (máy tắt giữa chừng) phải gỡ ĐẦU TIÊN, và cất thay đổi chưa
  commit vào stash trước khi `rebase --abort`.
- Không tự `npm ci` khi package-lock đổi: lượt đó build hỏng, cổng kiểm tra
  chặn đẩy. Gặp thì chạy `npm ci` tay trong thư mục chính.
- Kiểm tra tác vụ còn bật bằng PowerShell `Get-ScheduledTask` (.State), không
  đọc chữ `schtasks` (đổi theo ngôn ngữ Windows).
- HEIC: sharp không đọc được — giải mã qua bộ HEIF của Windows.
- Hỏng một phần cũng không ghi vân tay (cache), không thì tấm hỏng không bao
  giờ được thử lại.
- Vân tay (`.cache-anh.json`) có cả `RONG_TOI_DA` và `CHAT_LUONG`: đổi một
  trong hai thì lượt kế tiếp nạp lại MỌI sản phẩm từ ảnh gốc trên Drive. Lượt
  đó lâu và commit to; ảnh gốc đã bị chủ shop xoá khỏi Drive thì món đó giữ
  ảnh cũ.

## So khớp tên (`scripts/lib/khop-ten.mjs`)
- Tách chữ dính số ("ATK68RX" = "ATK 68 RX"); dấu "+" là một từ thật.
- Ngưỡng khớp mờ 60%. Khớp cả lượt trước rồi xử lý từ điểm cao xuống — thư mục
  khớp 100% luôn thắng thư mục na ná.
- Món ĐÃ BÁN khớp chắc hơn thì nhận là món đã bán, không cho thư mục ảnh của
  món đã bán giành ảnh của món đang bán tên na ná.
- File ảnh đặt theo tên phân loại ("Đen.jpg", "Hồng 2.jpg") thì vào đúng màu.
- Thư mục màu (`ghepThuMucMau`): trùng đúng tên trước, rồi mới tới tên viết tắt theo
  từ ("Xanh" cho "Xanh hồ") khi khớp duy nhất một phân loại chưa có thư mục. Thư mục tên
  dài hơn phân loại ("Vàng (lỗi led)" và "Vàng") là con khác: không lên web, chỉ báo.
  Đừng nới lại thành "chứa chữ": ảnh con lỗi sẽ đè ảnh con đẹp khi phân loại con lỗi bị gỡ.

## Dọn ảnh gốc món đã bán
`nap-anh.mjs` CHUYỂN (không xoá) sang `Ảnh gear/_Đã bán/<đường dẫn cũ>` khi đủ
ba điều kiện: tên KHÍT món đã bán, đã bán từ 7 ngày, đang chạy trên đúng
`thuMucAnh`. Không đủ thì `BAO CAO.txt` ghi lý do.
- Đừng hạ ngưỡng 7 ngày: đó là phanh cho lượt đọc Sheet hỏng (món bị đọc nhầm
  là "vừa bán" mang ngày hôm nay).
- `_Đã bán` được bỏ qua ở `nap-anh.mjs` và `lib/giai-nen.mjs` (hằng số
  `THU_MUC_DA_BAN` ở `lib/da-ban.mjs`).

## AI trên cloud
- Đừng commit ảnh nạp thử: để lượt 15 phút trên máy shop tự nạp, tránh hai bên
  cùng sửa `public/products/` gây xung đột rebase.

- Tên thư mục không KHÍT tên món đã bán (vd "Pulsar Tenz" ↔ "Tenz ( đen )",
  "ATK F1 Leviatan" ↔ "F1 Extreme Leviatan") thì không bao giờ tự chuyển —
  chủ shop tự kéo vào `_Đã bán`.

## Còn dở
- `_Đã bán` không tự xoá; chủ shop tự xoá khi cần chỗ.

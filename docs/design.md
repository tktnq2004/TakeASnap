# SnapShot — Design system

> Bản Phase 4: giao diện tối than chì + xanh trời (bản B2, đổi từ xanh dương – trắng), chốt qua 3 vòng chọn trên canvas thiết kế (5 phong cách → 5 bố cục mỗi màn → bản ghép).
> Hệ thống, copy và motion vẫn theo **tasteskill 2.5** (`.claude/skills/design-taste-frontend`); quy tắc màn hình di động lấy từ skill `imagegen-frontend-mobile` (vùng an toàn, chữ đủ to, ít khung lồng khung).
> Nghiệp vụ ở [business-flow.md](business-flow.md), kỹ thuật ở [roadmap.md](roadmap.md).

---

## 1. Hướng đã chốt

| Mục | Giá trị | Nguồn |
|---|---|---|
| Nền tảng | iOS và Android (Expo Go), chỉ tiếng Việt | [roadmap §0](roadmap.md#0-phạm-vi-đã-chốt) |
| Màu | **Xanh dương – trắng.** Camera nền tối; mọi màn khác nền trắng xanh | người dùng chọn, vòng 1 |
| Phong cách | **Bo tròn thân thiện**: khối to, bo lớn, dễ bấm (phong cách 2) | vòng 1 |
| Chữ | **Nunito** 600 / 700 / 800 | phong cách 2 |
| Bố cục | Camera C + cột công cụ dọc của D · Thư viện A · Pose của bạn D + thanh nổi của A · Menu B · Chỉnh pose A · Bảng màu B | vòng 2 |
| Camera | Zoom nút nhanh (kéo ra thước) · giữ nút độ hiện để kéo · cột công cụ kéo được | vòng 3 |

Vì sao camera vẫn tối: nền sáng quanh khung ngắm làm mắt đánh giá sai độ sáng và màu của cảnh. Các màn khác là màn đọc và chọn, nền sáng dễ nhìn hơn ngoài trời.

**So với các app lấy camera làm màn chính** (vòng 3): hàng ảnh vừa chụp · nút chụp · đổi camera giống Camera iPhone, Pixel, Samsung. Thanh trên ít nút rồi mở thêm cùng hướng với Camera iOS 26. Cột công cụ dọc giống Snapchat, Instagram. Zoom nút nhanh giống Camera iPhone, Pixel.

---

## 2. Nguyên tắc

1. **Ảnh là nhân vật chính.** Khung ngắm, pose và ảnh chiếm phần lớn màn hình. Điều khiển gọn ở mép, nền kính mờ trên camera.
2. **Một tay, một ngón.** Mọi thao tác hay dùng trên Camera nằm trong tầm ngón cái: nút chụp, zoom, cột công cụ. Thao tác có giá trị liên tục (zoom, độ hiện) làm bằng **giữ rồi kéo** ngay tại nút, thả tay là xong.
3. **Một màu nhấn, dùng có lý do.** Xanh `accent` chỉ cho: nút chính, trạng thái đang chọn/bật, thanh trượt, vòng chọn. Trên camera dùng xanh nhạt `camAccent` cho cùng các việc.
4. **Một hệ thống.** Một kiểu nút chính, một kiểu nút phụ, một kiểu nút icon, một họ radius, một thang khoảng cách. Không có màn nào tự đặt kiểu riêng.
5. **Đi theo ngón tay.** Trong lúc kéo, vật đi đúng 1:1 với ngón tay, không trễ, không easing. Chuyển động chỉ có ở lúc thả.
6. **Nói thẳng.** Mỗi nhãn đọc lên cho người lạ cũng hiểu ngay. Không ẩn dụ, không khen sản phẩm, không dấu chấm than.
7. **Không tím.** Mọi màu có hue OKLCH trong khoảng 270–330° đều bị loại khỏi UI, kể cả bảng màu pose có sẵn.
8. **Bóng chỉ cho lớp nổi.** Nút nổi, thanh nổi, menu, bảng màu, ô đang được nhấc lên có bóng mềm. Card và panel nằm yên thì không có bóng.

---

## 3. Token

Tất cả nằm trong `src/ui/tokens.ts`. Component chỉ đọc token, không viết mã màu hay số trực tiếp.

### 3.1 Màu

**Tối cả app — than chì + xanh trời (bản B2, chốt 2026-11-17 trên canvas, trang "B — cặp xanh và đen dịu mắt").** Thay cho xanh dương – trắng của vòng 3. Lý do (góp ý sau phiếu Phase 4): nền trắng ở Chỉnh sửa làm mỏi mắt khi nhìn lâu và khó thấy màu sáng (viền trắng mặc định của pose); Camera, icon và màn mở app vốn đã tối nên cả app giờ một tông, không chói khi chuyển màn.

- Nền xám than **trung tính** (không ngả xanh): màu ảnh, màu pose và màu lấy từ ảnh hiện đúng như thật.
- Không đen tuyền, chữ trắng ngà: đỡ nhòe chữ, các lớp thẻ còn tách nhau bằng độ sáng.
- Một màu nhấn duy nhất là xanh trời dịu `#8AB4F8`, dùng chung cho Camera; nút chính nền nhấn, chữ tối.

```ts
export const color = {
  // các màn ngoài Camera (Thư viện, Chỉnh sửa, Cài đặt, Xem ảnh vừa chụp)
  bg:          '#131416', // nền màn
  surface:     '#1D1F23', // card, panel, menu, nút phụ
  surfaceAlt:  '#27292E', // ô nhập, rãnh segmented trong card
  accentSoft:  '#242C3A', // nút nhẹ, rãnh slider, nhãn giá trị
  ink:         '#E8EAED', // chữ chính, icon (trắng ngà)
  muted:       '#9AA0A6', // nhãn, chữ phụ, gợi ý
  faint:       '#5F6368', // icon tắt, mũi tên phải (chỉ trang trí, không cho chữ)
  line:        '#2C2F34', // hairline trong nhóm
  accent:      '#8AB4F8', // nút chính, đang chọn
  accentInk:   '#121417', // chữ trên accent (tối)
  danger:      '#F28B82', // xóa: nền nút đặc, hoặc chữ trên thẻ
  dangerInk:   '#121417',
  switchOff:   '#3C4043', // rãnh công tắc lúc tắt
  swatchEdge:  '#5F6368', // viền ô màu gần trùng nền (màu Đen của pose)
  knob:        '#F1F3F4', // núm thanh kéo, công tắc
  onImage:     '#FFFFFF', // nét vẽ đè lên ảnh, luôn trắng
  shadow:      '#000000',
  menuScrim:   'rgba(19,20,22,0.62)', // sau menu pose (iOS có làm mờ tông tối)
  popoverScrim:'rgba(0,0,0,0.35)',    // sau bảng màu nổi

  // camera (nền tối)
  camBg:       '#05070D', // nền quanh khung ngắm
  camInk:      '#FFFFFF',
  camMuted:    'rgba(255,255,255,0.7)',
  camGlass:    'rgba(255,255,255,0.12)', // cụm nút trên thanh trên, cụm zoom, nút đổi camera
  camScrim:    'rgba(5,7,13,0.55)',      // cột công cụ, nút zoom
  camPanel:    'rgba(16,22,36,0.94)',    // bảng mở thêm công cụ
  camAccent:   '#8AB4F8', // = accent: viền nút pose, zoom đang dùng, thanh độ hiện, vạch thước khi máy còn lệch
  grid:        'rgba(255,255,255,0.35)',
  checkerA:    '#17181B', // nền ô caro sau preview pose (tối)
  checkerB:    '#1D1F23',
} as const;
```

Tương phản (WCAG, đã tính; `tokens.test.ts` kiểm):

| Cặp | Tỉ lệ | Dùng cho |
|---|---|---|
| `ink` trên `bg` | 15.3:1 | mọi chữ đọc |
| `muted` trên `bg` / `surface` | 7.0 / 6.3:1 | nhãn, gợi ý |
| `accentInk` trên `accent` | 8.8:1 | chữ trên nút chính |
| `accent` trên `bg` / `accentSoft` | 8.8 / 6.7:1 | chữ nút phụ, giá trị slider |
| `dangerInk` trên `danger` / `danger` trên `surface` | 7.7 / 6.9:1 | nút xóa đặc / chữ xóa |
| `camAccent` trên `camBg` | 9.6:1 | trạng thái trên camera |

- Ô màu gần trùng nền thẻ (tương phản dưới 1.6:1, ví dụ màu Đen của pose) có viền `swatchEdge` (`needsEdge` trong `src/ui/contrast.ts`).
- Ngoại lệ ở thước cân bằng: `camAccent` thường báo "đạt", riêng vạch thước dùng `camAccent` cho "đang lệch"; máy thẳng thì vạch trắng `camInk` (theo yêu cầu người dùng, phiếu Phase 5b mục 26.1, 27.4).
- Thanh trạng thái máy: chữ sáng ở mọi màn; `app.json` `userInterfaceStyle: "dark"` để hộp thoại và bàn phím của máy cũng tối.
- Màu không bao giờ đứng một mình để báo trạng thái: xóa luôn có icon thùng rác và chữ "Xóa", flash tự động có chữ "A".
- Không gradient trong UI. Ngoại lệ là ô chọn màu và thanh hue trong Bảng màu (nội dung, không phải trang trí).
- Bản vẽ trên canvas của các màn (vòng 1–3) vẫn là bản xanh – trắng; bố cục giữ nguyên, chỉ đổi màu theo bảng trên.

### 3.2 Màu cho pose (màu chức năng)

Màu người dùng chọn cho viền, nét mặt và lớp phủ, phải nổi trên mọi cảnh chụp. Không thuộc màu UI, nhưng vẫn không có tím.

| Tên | Mã | Mặc định cho |
|---|---|---|
| Trắng | `#FFFFFF` | viền, nét mặt |
| Cam | `#FF8A3D` | phủ |
| Vàng | `#FACC15` | |
| Xanh lá | `#22C55E` | |
| Đỏ | `#F87171` | |
| Xanh dương | `#2563EB` | |
| Đen | `#10213F` | |

Ô dấu cộng cuối hàng mở **Bảng màu** (§6.11). Màu người dùng tự chọn là nội dung của họ, không bị luật cấm tím. Bảng màu nhớ 6 màu dùng gần đây.

### 3.3 Chữ

Nunito qua `@expo-google-fonts/nunito` (JS thuần + `expo-font`, chạy trong Expo Go). Phase 4 bỏ Urbanist và DM Mono.

```ts
export const font = {
  semibold: 'Nunito_600SemiBold',
  bold:     'Nunito_700Bold',
  heavy:    'Nunito_800ExtraBold',
};

export const type = {
  title:   { fontFamily: font.heavy,    fontSize: 30, lineHeight: 35 }, // tiêu đề màn mở đè lên Camera
  titleSm: { fontFamily: font.heavy,    fontSize: 18, lineHeight: 22 }, // tiêu đề giữa đầu màn trong luồng
  head:    { fontFamily: font.heavy,    fontSize: 18, lineHeight: 22 }, // tên nhóm pose
  body:    { fontFamily: font.semibold, fontSize: 16, lineHeight: 23 },
  button:  { fontFamily: font.heavy,    fontSize: 16, lineHeight: 20 },
  label:   { fontFamily: font.heavy,    fontSize: 15, lineHeight: 19 }, // nhãn slider, công tắc, chip
  hint:    { fontFamily: font.semibold, fontSize: 14, lineHeight: 20 }, // gợi ý, chữ phụ
  caption: { fontFamily: font.heavy,    fontSize: 13, lineHeight: 16 }, // tên nhóm trong Cài đặt, giá trị trong nhãn
  num:     { fontFamily: font.bold,     fontSize: 13, lineHeight: 16, fontVariant: ['tabular-nums'] },
  badge:   { fontFamily: font.heavy,    fontSize: 11, lineHeight: 18 }, // huy hiệu trên nút, 1–3 ký tự
};
```

- Viết hoa chữ đầu câu. Không viết hoa toàn bộ, trừ tên nhóm trong Cài đặt (`caption`, giãn chữ 0.02em).
- Không chữ nào dưới 13 px, trừ huy hiệu 11 px trên nút (A, 60) và số 12 px trên thước zoom.
- Số dùng `tabular-nums` để không nhảy độ rộng khi kéo: `1,0×`, `40%`, `4,0 px`. Dấu thập phân là dấu phẩy.
- Theo cỡ chữ hệ thống qua `allowFontScaling`, tối đa 1.3× cho điều khiển camera (`maxFontSizeMultiplier`).

### 3.4 Khoảng cách, kích thước, radius

```ts
export const space  = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 32, 8: 48 } as const;
export const radius = { sm: 12, md: 16, lg: 20, xl: 24, xxl: 28, full: 999 } as const;
export const size = {
  tap:        44, // vùng chạm nhỏ nhất
  button:     54, // nút chữ ở đáy màn
  buttonSm:   36, // nút chữ trong card (Hủy, Xong)
  chip:       42, // chip tab Chỉnh pose
  iconButton: 44,
  shutter:    82, // vòng ngoài 5 px trắng, đĩa trong accent
  thumb:      54, // ảnh vừa chụp, đổi camera
  swatch:     36,
  edge:       12, // lề màn: mép tới khối và mép tới điều khiển camera
  railW:      52,
};
```

| Radius | Dùng cho |
|---|---|
| `sm` 12 | ô nhập, ô chọn màu trong Bảng màu, nút icon vuông trong card |
| `md` 16 | ô pose trong lưới 4 cột, ảnh vừa chụp |
| `lg` 20 | nhóm Cài đặt, Bảng màu, menu |
| `xl` 24 | card nhóm Thư viện, ảnh trong Xem ảnh vừa chụp, bảng mở thêm trên camera |
| `xxl` 28 | khung ngắm, preview Chỉnh pose, panel điều khiển, thanh nổi |
| `full` | nút chữ, nút icon, chip, segmented, nút chụp, cột công cụ |

Khung ngắm bo `xxl` (đổi so với Phase 2): khung đặt trên nền tối nên góc bo không làm hiểu sai vùng ảnh, ảnh lưu vẫn là hình chữ nhật đủ góc.

### 3.5 Motion

```ts
export const motion = {
  in: 140, out: 200, press: 90, panel: 200, slide: 240, image: 600, holdDelay: 300,
  ease:   Easing.bezier(0.2, 0.8, 0.2, 1),    // mọi bước UI
  easeIO: Easing.bezier(0.65, 0, 0.35, 1),    // khi vật di chuyển một quãng
};
```

| Thành phần | Chuyển động | Thời gian |
|---|---|---|
| Nút (mọi loại) | nhấn: scale .97, thả: về lại | 90 ms vào, 200 ms ra |
| Nút chụp | nhấn: đĩa trong thu 4 px; chụp xong: khung ngắm tối 40% rồi sáng lại | 90 ms; 140 ms |
| Zoom nút ↔ thước | cross-fade tại chỗ, thước hiện ngay khi ngón bắt đầu kéo ngang | 140 ms |
| Cột công cụ ↔ thanh độ hiện | cột co lại, thanh giãn ra quanh ngón tay; thả tay thì ngược lại | 140 ms `ease` |
| Cột công cụ khi quăng | trôi theo vận tốc rồi dính mép trái/phải, không nảy | 240 ms `easeIO` |
| Bảng mở thêm trên camera | mờ + trượt 8 px từ thanh trên | 200 ms |
| Sheet / màn mở đè | trượt lên từ đáy, không nảy | 240 ms `easeIO` |
| Menu pose | ô pose phóng lên, nền mờ, menu hiện dưới ô | 140 ms `ease` |
| Bảng màu | phóng từ ô màu tự chọn (gốc là mũi tên) | 140 ms `ease` |
| Overlay khi kéo | đi đúng 1:1 theo ngón tay | 0 |
| Overlay thả vào điểm hít / chạm đúp | về 0°/90° · về vị trí gốc | 140 ms `ease` · 240 ms `easeIO` |
| Ảnh vừa chụp | ảnh mới thay ảnh cũ bằng cross-fade | 200 ms |

Cấm:
- `spring` có nảy hoặc vượt đích.
- Chuyển động tự chạy khi người dùng không chạm.
- Loader che màn hình. Khi đang xử lý: giữ nguyên màn, hiện các bước cụ thể (§6.8).
- Khi bật Reduce Motion: sheet, bảng, menu đổi ngay; mọi chuyển động thả về đích thành tức thì. Cử chỉ vẫn đi theo ngón tay.

### 3.6 Haptics

> `expo-haptics` có trong Expo Go. Mọi lệnh rung đi qua `src/lib/haptics.ts`, file này tự bỏ qua nếu máy thiếu module. Mọi phản hồi quan trọng vẫn có tín hiệu nhìn thấy được.

| Sự kiện | Kiểu |
|---|---|
| Chụp ảnh | `impactLight` |
| Overlay hít vào 0°/90° | `selection` |
| Overlay vào vùng xóa | `notificationWarning` (một lần mỗi lần vào) |
| Thước cân bằng chuyển sang thẳng | `selection` |
| Zoom đi qua mốc 0,5 · 1 · 2 · 3 khi kéo thước | `selection` |
| Thanh độ hiện chạm 0% hoặc 100% | `selection` |
| Cột công cụ dính vào mép | `selection` |
| Mở menu pose (giữ ô) | `impactMedium` |
| Chọn / bỏ chọn người, chọn ô khi vuốt chọn nhiều | `selection` |
| Lưu pose / lưu ảnh xong | `notificationSuccess` |

### 3.7 Icon

- **Một bộ: Lucide** (`lucide-react-native`). Nét 2 (2.25 cho mũi tên và X), cỡ 20 trong nút 44, 18 trong chip và nút nhỏ.
- Không emoji làm icon. Mọi nút chỉ có icon phải có `accessibilityLabel` tiếng Việt, cùng chữ với nhãn ở §5.

| Việc | Icon Lucide |
|---|---|
| Đổi camera | `switch-camera` |
| Flash tắt / bật / tự động | `zap-off` / `zap` / `zap` + huy hiệu "A" |
| Hẹn giờ | `timer` (+ huy hiệu số giây khi bật) |
| Mở thêm công cụ | `chevron-down` (xoay 180° khi đang mở) |
| Bố cục · Thước cân bằng | `grid-3x3` (tắt / lưới; kỹ thuật khác: hình nhỏ của kỹ thuật, §6.15) · `ruler` |
| Cài đặt | `settings` |
| Nút pose | thumbnail pose đang dùng; chưa có pose thì `plus` |
| Chỉnh pose · Độ hiện · Lật ngang · Ẩn / hiện pose | `pencil` · `contrast` · `flip-horizontal-2` · `eye-off` (đang ẩn: `eye`, nền `accent`) |
| Gỡ pose, xóa | `trash-2` |
| Tab Viền · Phủ · Nền · Cọ | `pen-tool` · `droplet` · `image` · `brush` |
| Cọ Thêm · Xóa | `plus` · `eraser` |
| Hoàn tác / làm lại | `undo-2` / `redo-2` |
| Mở Bảng màu · Lấy màu từ ảnh | `plus` · `pipette` |
| Thêm ảnh từ máy | `image-plus` |
| Dùng để chụp (menu) | `camera` |
| Chia sẻ ảnh | `share` |
| Chọn (dấu tích) | `check` |
| Đóng · Quay lại · Mở mục | `x` · `corner-up-left` + chữ "Quay lại" · `chevron-right` |

---

## 4. Component

Mỗi loại chỉ có một kiểu. Không màn nào được tự tạo nút riêng.

| Component | Mô tả |
|---|---|
| `Button` `primary` | cao 54, `full`, nền `accent`, chữ `accentInk` `button`, bóng `accent` 35%. **Mỗi màn một nút primary** |
| `Button` `secondary` | cao 54, `full`, nền `surface`, chữ `accent` (trên nền `bg`) |
| `Button` `soft` | cao 52, `full`, nền `accentSoft`, chữ `accent` ("Chọn tất cả") |
| `Button` `danger` | cao 52, `full`, nền `danger`, chữ `dangerInk` + icon `trash-2`; chỉ cho xóa hàng loạt không hoàn tác được |
| `Button` `dangerText` | nền trong suốt hoặc `surface`, chữ `danger` + icon ("Xóa ảnh", "Xóa bộ tách") |
| `Button` `text` | chữ `accent`, không nền |
| `BackButton` | cao 44, `full`, nền `surface`, icon `corner-up-left` `accent` + chữ "Quay lại" |
| `CloseButton` | 44×44, `full`, nền `surface`, icon `x` `ink` |
| `IconButton` | 44×44, `full`. Trên camera: nền trong suốt bên trong cụm kính; đang bật: nền `accent`. Có thể mang `Badge` |
| `Badge` | 18 cao, nền trắng, chữ `accent` `badge`, góc trên phải nút |
| `GlassGroup` | cụm nút camera: nền `camGlass`, `full`, đệm 4, khe 2 |
| `ToolRail` | cột công cụ pose: rộng 52, nền `camScrim`, `full`, đệm 4, khe 4, nút thu gọn / mở cao 28 ở đầu cột (khi có pose). Kéo ở bất kỳ đâu trên cột để dời, quăng ngang dính mép trái/phải, luôn kẹp trong khung ngắm, nhớ vị trí và trạng thái thu gọn (§6.1) |
| `ZoomControl` | 4 nút 0,5 · 1× · 2 · 3 trong `GlassGroup`; kéo ngang thì thành **thước cuộn kim giữa** 330×56 (§6.1) |
| `Shutter` | 82, vòng 5 px trắng, đĩa `accent` |
| `Chip` | cao 42, `full`, nền `surface`, icon 18 `accent` + chữ `label`; đang chọn: nền `accent`, chữ và icon trắng. Tab của Chỉnh pose |
| `Segmented` | rãnh `surface` (trên `bg`) hoặc `surfaceAlt` (trong card), đệm 3–4, ô `full`; đang chọn: nền `accent` chữ trắng. Pose mẫu / Pose của bạn, Viền / Mặt, Thêm / Xóa, Lưới |
| `Slider` | rãnh 10 `accentSoft`, phần đã chọn `accent`, núm 28 trắng viền 4 `accent`. Nhãn `label` trái, giá trị `num` trong nhãn tròn `accentSoft` bên phải |
| `Switch` | 52×32, bật `accent`, tắt `#D5DDEA`, núm trắng 26 |
| `Swatch` | 32 tròn (7 màu sẵn + ô màu tự chọn vừa một hàng 330); màu trắng có viền 2 px `#DCE6F7`; đang chọn: vòng 2 px `accent` cách 2 px |
| `PoseTile` | nút bút chì tròn 28 ở góc dưới phải (nền `camScrim`, viền trắng 35%, chạm đổi nền `accent`): chạm = mở Chỉnh pose ngay (pose mẫu: tạo bản sao khi lưu); ẩn khi đang chọn nhiều (phiếu Phase 5 lần 7). Ảnh gốc đầy đủ màu. Thư viện: 110×146 bo 18. Lưới 4 cột: bo 16. Pose mẫu thêm viền trắng 1.5 px; pose của bạn vẽ style của chính bản đó (độ dày ≤ 2 px). Chạm = dùng để chụp; giữ = menu. Chế độ chọn: vòng 24 ở góc dưới phải, cùng tâm với nút bút chì (phiếu Phase 5 lần 8); đã chọn = viền 3 px `accent` + phủ `accent` 15% + đĩa `accent` có dấu tích |
| `GroupCard` | nền `surface`, `xl`, đệm 16 (phải 0 để hàng ảnh tràn mép) |
| `SettingsGroup` | nền `surface`, `lg`, hàng cao ≥ 56, hairline `line` thụt 16 |
| `FloatingBar` | nền `surface`, `xxl` + 4, đệm 8, bóng; ghim đáy cách 30 |
| `ContextMenu` | menu pose: nền mờ (blur 12 + `bg` 62%), ô phóng to 150×200, menu 250 rộng nền `surface` `lg` + 2, hàng 52, mục nguy hiểm tách bằng dải 8 px `bg` |
| `ColorPopover` | Bảng màu: 306 rộng, `lg`, bóng, mũi tên chỉ vào ô màu tự chọn (§6.11) |
| `StatusSteps` | danh sách bước đang xử lý: xong = đĩa `accent` có dấu tích, đang chạy = vòng quay, chưa tới = vòng xám; chữ `label` |
| `EmptyState` | một câu `body` nói chuyện gì đã xảy ra + một nút làm tiếp; dùng chung cho trống, lỗi, thiếu quyền. Không icon minh họa, không câu hướng dẫn thêm |

Panel điều khiển của Chỉnh pose có **chiều cao cố định** (222): đổi tab không làm preview co giãn.

---

## 5. Copy

Theo `references/copy.md`, viết bằng tiếng Việt.

### 5.1 Luật

1. **Tiêu đề có danh từ:** "Thư viện pose", "Chỉnh pose", "Cài đặt". Không câu hỏi, không câu cảm thán.
2. **Nút = động từ + đối tượng,** 1–4 từ: "Chụp ảnh", "Lưu pose", "Xóa 5 pose", "Chia sẻ ảnh". Không dùng "OK", "Xác nhận", "Tiếp tục".
3. **Một việc, một cách gọi.** "Lưu pose" ở mọi nơi.
4. **Không quảng cáo, không cảm thán.**
5. **Lỗi = chuyện gì xảy ra + làm gì tiếp** ([business-flow §10.3](business-flow.md#103-thông-báo-lỗi)).
6. **Không placeholder, không chữ mẫu** trong bản build.
7. **Không chữ trên ảnh** ngoài nhãn điều khiển cần thiết. Thumbnail pose không có caption.

### 5.2 Bảng nhãn chuẩn

| Chỗ | Nhãn |
|---|---|
| Nút chụp (a11y) | Chụp ảnh |
| Nút pose (a11y) | Mở thư viện pose |
| Mở / đóng bảng công cụ (a11y) | Mở thêm công cụ / Thu gọn công cụ |
| Cột công cụ (a11y) | Cột công cụ pose, kéo để dời chỗ |
| Vùng xóa | Thả để gỡ pose |
| Thêm pose | Thêm ảnh từ máy |
| Menu pose của bạn | Chụp · Sửa · Xóa |
| Menu pose mẫu | Chụp · Tạo bản sao |
| Menu, cách hủy | Chạm ra ngoài để hủy |
| Chọn nhiều | Đã chọn n · Hủy · Chọn tất cả · Xóa n pose |
| Màn Chỉnh pose (tiêu đề) | Chỉnh sửa |
| Chọn người (bước trên màn đang xử lý) | Chọn người · n/m · Hủy · Dùng n người |
| Chỉnh pose, tab | Viền · Phủ · Nền · Cọ |
| Chỉnh pose, nút | Lưu thành bản mới · Lưu pose |
| Bảng màu | Mã màu · Lấy màu từ ảnh · Gần đây |
| Xem ảnh vừa chụp | Ảnh n trên m · Xóa ảnh · Chia sẻ ảnh |
| Cài đặt | Chụp · Dung lượng · Giới thiệu; Lưu như thật / Lưu soi gương; Rung phản hồi; Xóa bộ tách |
| Thiếu quyền camera (trong khung ngắm) | SnapShot cần camera để chụp theo pose. · Mở Cài đặt |

---

## 6. Màn hình

Khung vẽ cho máy 390×844. Bản vẽ đầy đủ trên canvas thiết kế (trang "Bản ghép — vòng 3"). Số đo dưới đây là cho 390×844; máy khác giữ lề và cỡ nút, khung ngắm và preview co theo chiều rộng.

**Hai kiểu đầu màn** (business-flow §7.3):
- **Màn mở đè lên Camera** (Thư viện pose, Cài đặt, Xem ảnh vừa chụp): tiêu đề `title` bên trái, `CloseButton` bên phải. Đóng là về Camera.
- **Màn là một bước trong luồng** (Chỉnh pose): `BackButton` bên trái, tên màn `titleSm` căn giữa.

### 6.1 Camera

```
┌──────────────────────────────────┐
│ ( 📏  3:4  ⌄• )          ( ⚙ ) │  top 52: GlassGroup trái · Cài đặt 52 phải
│╭────────────────────────────────╮│  khung ngắm: top 112, rộng hết màn, bo 28
││··························· ╭──╮ ││
││·········╭──╮·············│ ═ │││  cột công cụ (ToolRail), mặc định mép phải,
││·········│  │  pose ·······│[▣]│││  giữa khung ngắm:
││········╭┴──┴╮············│ ✎ │││    nút thu gọn · nút pose · Chỉnh pose
││──── ╱╱╱╱╱╱ ────··········│ ◐ │││    · Độ hiện (huy hiệu %) · Lật ngang
││·········│  │·············│ ⇋ │││    · Ẩn / hiện pose
││·········╰──╯·············│ ⊘ │││
││··························· ╰──╯ ││  thước cân bằng: 2 vạch trắng cố định,
│╰────────────────────────────────╯│  vạch giữa vàng nghiêng theo máy
│       ( 0,5  [1×]  2   3 )       │  ZoomControl, top 660
│                                  │
│   [ảnh]      (( ● ))      ( ⟲ )  │  top 720: ảnh vừa chụp 54 · nút chụp 82 · đổi camera 54
└──────────────────────────────────┘
```

- **Không còn hàng chọn chế độ** dưới nút chụp (vòng 3).
- **Thanh trên** (góp ý Phase 4): Đèn flash (huy hiệu "A" khi tự động), Hẹn giờ (huy hiệu số giây), Bố cục (thay nút Lưới; lưới có huy hiệu 3 / 4, §6.15), Thước cân bằng (mặc định bật), Tỉ lệ (chữ `3:4`), nút Mở thêm. Chạm nút trên thanh để đổi nhanh. Cài đặt tách riêng bên phải.
- **Bảng mở thêm** (chạm nút ⌄): bảng `camPanel` rộng hết màn trừ lề (tối đa 360), bo 24, ngay dưới thanh trên. Hai hàng cao 48 để chọn thẳng giá trị: Đèn flash `[Tắt | Tự động | Bật]`, Hẹn giờ `[Tắt | 3 s | 10 s]` (hàng Bố cục phụ đã bỏ 2026-11-26). Lưới chọn trong bảng Bố cục. **Thả xuống** cao dần từ 0 trong 200 ms `easeIO`, các hàng trượt xuống 12 px và hiện dần; **kéo lên** ngược lại; mũi tên xoay 180° theo. Chạm ra ngoài hoặc nút ⌃ thì thu lên.
- **Thước cân bằng:** vạch giữa 80×2 màu `camAccent` xoay theo độ nghiêng; lệch dưới 1° thì ba vạch nối thẳng, vạch giữa đổi trắng `camInk`, rung `selection` (ra khỏi "thẳng" khi lệch quá 1,5°). Đây là ngoại lệ màu ở §3.1 (người dùng chọn, phiếu Phase 5b mục 26.1, 27.4). Cầm ngang thì "thẳng" là đỉnh máy nằm ngang.
- **Cột công cụ (`ToolRail`):**
  - Chạm nhanh một nút = bấm nút. Kéo ở **bất kỳ đâu trên cột** (ngón đi quá 10 px) = dời cột; khi đó lượt chạm của nút bị hủy nên thả tay không bấm nhầm.
  - **Thu gọn** (góp ý Phase 4): nút ⌃ ở đầu cột thu cột lại, chỉ còn nút chọn pose; nút ⌄ mở lại. **Mép trên cột đứng yên**: thu gọn thì cột cuộn lên, mở thì xổ xuống (200 ms `easeIO`, các nút phụ mờ dần và trượt 12 px; mũi tên xoay theo). Vị trí lưu là mép trên cột; mở ra mà chạm mép dưới khung thì cột dịch lên vừa đủ. Trạng thái thu gọn được nhớ.
  - Kéo dọc tự do; thả với vận tốc ngang thì cột trôi rồi dính mép trái hoặc phải; thả chậm thì dính mép gần hơn.
  - Luôn kẹp trong khung ngắm (cách mép khung 6). Đổi tỉ lệ khung thì kẹp lại.
  - Vị trí lưu vào cài đặt máy, lần mở sau giữ nguyên.
  - Cột sang trái thì nhãn và thanh độ hiện mở về phía phải.
- **Độ hiện:** chạm = đổi nhanh 100% → 60% → 30%. **Giữ 300 ms** = các nút trong cột nhường chỗ cho thanh kéo dọc **gọn trong khung cột** (không lấn ra ngoài); số % ở đầu cột. Kéo lên tăng, kéo xuống giảm (0–100%, bước 5), tính theo quãng ngón tay đi, không cần ngón tay nằm đúng chỗ núm (góp ý Phase 4). Thả tay: giữ giá trị, cột trở lại. Cả thao tác một ngón.
- **Zoom (`ZoomControl`)** — thước cuộn kim giữa (chọn ở vòng 4, kiểu B):
  - Lúc nghỉ: 4 nút `0,5 · 1× · 2 · 3` trong cụm kính; nút đang dùng to 44, chữ `camAccent`, mang giá trị thật (vd `1,4×`).
  - Chạm nút = nhảy tới mức đó.
  - Đặt ngón lên cụm rồi kéo ngang = 4 nút đổi thành **thước cuộn** 330×56 tại chỗ (nền `camScrim`, bo `full`). **Kim đứng yên ở giữa** (3×30, `camAccent`); thước chạy dưới kim theo ngón tay, kéo sang trái là tăng zoom. Thước theo thang log (mỗi lần gấp đôi cách nhau 70 px), vạch nhỏ mỗi 0,1, vạch lớn kèm số ở 0,5 · 1 · 2 · 3 · 5; vạch và số mờ dần về hai mép.
  - Giá trị hiện trong nhãn `accent` ngay trên kim (`1,4×`), luôn ở giữa nên mắt không phải đuổi theo.
  - 0,5×–5×, bước 0,1; đi qua mốc 0,5 · 1 · 2 · 3 thì rung `selection`. Thả tay: giữ mức zoom, thước thu về 4 nút.
  - Camera trước và Android không có ống góc rộng: bỏ nút `0,5`.
  - iPhone có camera ảo (Triple / Dual Wide): app luôn dùng camera ảo, máy tự chuyển ống khi zoom nên không chớp khi qua 1×. Máy chỉ có ống rời vẫn phải đổi ống, còn chớp.
  - Pinch ngoài pose vẫn zoom như cũ.
- **Hàng chụp:** Ảnh vừa chụp 54 bo 17 viền 2 trắng 80% · nút chụp 82 · Đổi camera 54 nền `camGlass`. Lề hai bên 40.
- **Ở tỉ lệ 9:16** khung ngắm tràn ra sau thanh trên và cụm zoom: mọi nút đã có nền kính nên vẫn đọc được.

### 6.2 Camera — chưa có pose

- Lần đầu mở app, hoặc khi đã gỡ pose: cột chỉ còn nút pose là **ô tròn 44 có dấu cộng** (icon `plus` trắng, viền 2 px `camAccent`, nền trong). Chạm mở Thư viện pose.
- Không có gợi ý, bóng chữ hay hiệu ứng chỉ chỗ.
- Chưa chụp ảnh nào: ô ảnh vừa chụp chỉ có viền trắng 25%, không bấm được.

### 6.3 Camera — đang kéo pose

- Chạm vào pose là kéo được ngay; overlay mờ 60% và có khung bao 1 px trắng 40% trong lúc kéo.
- Cột công cụ và hàng chụp mờ còn 25%; cụm zoom được thay bằng **vùng xóa** 74 (vòng `danger` 3 px, nền `danger` 25%, icon `trash-2` 28) + chữ "Thả để gỡ pose".
- Ngón tay vào vùng xóa: overlay nhuộm đỏ, thu nhỏ về phía thùng rác, rung cảnh báo. Thả lúc đó thì gỡ pose; kéo ra thì trở lại như cũ.

### 6.4 Quyền camera

Không có màn riêng: mở app lần đầu thì gọi thẳng hộp thoại xin quyền của máy (`useCameraPermissions` của `expo-camera`). Camera vẫn vẽ đủ thanh trên, cột công cụ và hàng chụp trong lúc chờ.

Đã bị từ chối (hộp thoại không hiện lại được): trong khung ngắm tối chỉ có `EmptyState`: "SnapShot cần camera để chụp theo pose." và nút "Mở Cài đặt" (`Linking.openSettings()`). Thư viện pose vẫn mở được bằng nút pose.

### 6.5 Thư viện pose (mở đè lên Camera)

```
┌──────────────────────────────────┐
│ Thư viện pose                (x) │  title 30, CloseButton
│ ( [ Pose mẫu ] Pose của bạn  )   │  Segmented trên rãnh trắng, ô 46
│ ╭──────────────────────────────╮ │
│ │ Quán cà phê                  │ │  GroupCard: tên nhóm head, không đếm số pose
│ │ ┌───┐ ┌───┐ ┌───┐ ┌──        │ │  PoseTile 110×146 cuộn ngang, tràn mép phải card
│ │ └───┘ └───┘ └───┘ └──        │ │
│ ╰──────────────────────────────╯ │
│ ╭ Đường phố  7 pose ───────────╮ │
│ ╰──────────────────────────────╯ │
│        ( ▣  Thêm ảnh từ máy )    │  nút primary nổi, giữa, cách đáy 34
└──────────────────────────────────┘
```

- Mọi ô hiện ảnh gốc đầy đủ màu. Pose mẫu thêm viền trắng 1.5 px.
- Danh sách cuộn dưới nút nổi; chừa đáy 110 để ô cuối không bị che.

### 6.6 Pose của bạn (tab trong Thư viện)

- Lưới phẳng **4 cột**, khe 6, mỗi bản pose một ô (vẽ style của chính bản đó).
- Trống: một dòng `body` "Chưa có pose nào. Thêm một ảnh có người để lấy dáng." và nút primary "Thêm ảnh từ máy".
- **Chọn nhiều:** vào bằng "Chọn pose" (hoặc vuốt ngang qua các ô, như Ảnh của iPhone). Tiêu đề đổi thành "Đã chọn n pose" + nút "Hủy" (`secondary` nhỏ, chữ `accent`); không có dòng hướng dẫn. `FloatingBar` ở đáy: "Chọn tất cả" (`soft`) và "Xóa n pose" (`danger`, rộng 1.3 phần). Xóa có hộp thoại xác nhận.

### 6.7 Menu pose (giữ một ô)

- Nền mờ toàn màn, ô pose được nhấc lên và phóng to 150×200 (bo 22, bóng), menu ngay dưới ô.
- Pose của bạn: **Dùng để chụp** (chữ `accent`, icon `camera`) · Sửa pose (`pencil`) · dải 8 px · **Xóa pose** (chữ `danger`, `trash-2`).
- Pose mẫu: Dùng để chụp · Tạo bản sao để sửa. Không có Xóa.
- Dòng `hint` "Chạm ra ngoài để hủy" ở đáy. Ô gần đáy màn thì menu mở lên phía trên ô.
- Lớp phủ ngay trong màn Thư viện (không mở màn mới). iOS làm mờ bằng `BlurView` của `expo-blur` (có trong Expo Go) cộng lớp `menuScrim`; Android dùng lớp `menuScrimSolid` sáng 90%, vì làm mờ thật trên Android phải bọc cả nội dung trong `BlurTargetView`. Không dùng menu ngữ cảnh native.
- Ô nổi phóng từ đúng chỗ ô trong lưới (140 ms), menu hiện mờ dần ngay dưới; chọn một mục hoặc chạm ra ngoài thì thu về rồi mới làm việc đó. Rung `impactMedium` khi mở.

### 6.8 Đang xử lý (trong luồng Thêm ảnh từ máy)

- **Chọn người:** không có màn riêng; là một bước trên màn Đang xử lý (§6.13b, vòng 6).
- **Đang xử lý:** giữ đầu màn Thư viện; ảnh vừa chọn 288×384 mờ 60% với một vạch quét `accent`; dưới là `StatusSteps` trong card trắng:

| Bước | Chữ |
|---|---|
| Tải bộ tách người (chỉ lần đầu) | Tải bộ tách người, 12 trên 42 MB |
| Tách người | Tách người khỏi nền |
| Nét mặt | Tìm nét mặt |
| Contour | Vẽ dáng |

  Không có dòng chú thích nào khác. Lỗi: hộp thoại theo business-flow §10.3 ("Chọn ảnh khác", "Thử tải lại", "Thử lại").

### 6.9 Chỉnh pose

```
┌──────────────────────────────────┐
│ ( ↶ Quay lại )   Chỉnh pose      │  BackButton · titleSm giữa
│╭────────────────────────────────╮│  preview trên ô caro (checkerA/B, ô 10),
││▒░▒░▒░▒░▒░▒░ ╭──╮ ▒░▒░▒░▒░▒░▒░▒░││  top 106, cao 340, bo 28; ảnh contain,
││░▒░▒░▒░▒░▒░▒╭┴⊙⊙┴╮░▒░▒░▒░▒░▒░▒░▒││  không kéo / pinch
││▒░▒░▒░▒░▒░▒░╰┬──┬╯▒░▒░▒░▒░▒░▒░▒░││
│╰────────────────────────────────╯│
│ [Viền] (Phủ) (Nền) (Cọ)          │  Chip, top 458
│╭────────────────────────────────╮│  panel trắng, cao cố định 222, bo 28
││ [Viền|Mặt]        Hiện viền [●]││
││ ● ○ ● ● ● ● (+)                ││  Swatch; (+) mở Bảng màu
││ Độ dày                  (4,0 px)││
││ ━━━━━●────────────────────     ││
│╰────────────────────────────────╯│
│ ( Lưu thành bản mới ) ( Lưu pose )│  secondary 1 phần · primary 1.4 phần
└──────────────────────────────────┘
```

| Tab | Nội dung panel |
|---|---|
| Viền | `[Viền \| Mặt]` + công tắc cùng hàng · màu · Độ dày (viền 1–12 px, mặt 0.5–5 px), riêng cho từng cái. Ảnh không có mặt: ô "Mặt" tắt (chữ `faint`, không bấm được), không có dòng chú thích |
| Phủ | Hiện lớp phủ (công tắc) · màu (mặc định cam) · Độ đậm 0–100% |
| Nền | Độ hiện người · Độ hiện nền (0–100%) |
| Cọ | `[+ Thêm \| ⌫ Xóa]` + Hoàn tác, Làm lại (nút tròn 40 nền `surfaceAlt`, tắt = icon `faint`) · Cỡ cọ 8–64 px. Nét đang vẽ `accent` (thêm) hoặc `danger` (xóa) mờ 50%, con trỏ cọ là vòng trắng viền tối |

- **Không có chú thích hay hướng dẫn** nào trong màn Chỉnh pose.
- **Hoàn tác / Làm lại chỉ có ở tab Cọ**, vì chỉ nét cọ mới có lịch sử. Đầu màn không có nút hoàn tác.
- Pose mẫu: chỉ một nút "Lưu pose" rộng hết hàng.
- Nhãn nút phụ trên máy hẹp có thể rút còn "Lưu bản mới" (chuỗi riêng trong `strings.ts`).

### 6.10 Bảng màu

- Mở khi chạm ô dấu cộng hoặc ô màu tự chọn trong hàng màu. Bảng `ColorPopover` 306 rộng nổi trên panel, mũi tên chỉ đúng ô màu; nền sau phủ `ink` 12%.
- Nội dung: ô chọn độ sáng / độ đậm 112 cao · thanh hue 12 · hàng "Mã màu" (ô nhập HEX) + nút `pipette` "Lấy màu từ ảnh" · "Gần đây" 6 ô 30.
- Kéo trên ô sáng / đậm hoặc thanh màu thì preview đổi màu ngay (màu đi qua shared value, không re-render); thả tay mới ghi vào pose. Bảng không che hết pose. Chạm ra ngoài là xong, không có nút "Áp dụng". Màu khác lúc mở thì được đưa vào "Gần đây" (nhớ qua các lần mở app).
- Ô cuối hàng màu: dấu cộng; màu đang dùng không thuộc 7 màu sẵn thì ô cuối hiện chính màu đó (đang chọn), chạm vào mở lại Bảng màu.
- **Lấy màu từ ảnh:** chạm nút `pipette` thì bảng tạm ẩn, preview có viền `accent` 2 px; chạm vào ảnh để lấy màu đúng điểm ảnh gốc đó, rồi bảng mở lại với màu mới.

### 6.11 Cài đặt (mở đè lên Camera)

Tiêu đề "Cài đặt" + `CloseButton`. Ba `SettingsGroup`, mỗi nhóm có tên `caption` viết hoa phía trên:

| Nhóm | Hàng |
|---|---|
| CHỤP | Ảnh camera trước: `Segmented` [Lưu như thật \| Lưu soi gương] · Rung phản hồi: `Switch` |
| DUNG LƯỢNG | Bộ tách người, dung lượng `hint` + nút `dangerText` "Xóa bộ tách" |
| GIỚI THIỆU | Phiên bản · Nguồn ảnh mẫu › · Giấy phép model › |

Nhóm "Nhà phát triển" (Màn thử nghiệm) chỉ hiện trong bản dev (`__DEV__`).

- "Ảnh camera trước" đổi prop `mirror` của camera; "Rung phản hồi" tắt mọi lệnh rung trong `src/lib/haptics.ts`. Cả hai nhớ qua các lần mở app (`settingsStore`).
- "Xóa bộ tách" xóa thư mục `Paths.document/models/pose`, có xác nhận; dung lượng đọc từ file thật trong máy.
- "Nguồn ảnh mẫu", "Giấy phép model" mở hộp thoại ngắn; trang ghi nguồn đầy đủ làm ở Phase 6.

### 6.12 Xem ảnh vừa chụp (mở đè lên Camera)

- Đầu màn: "Ảnh vừa chụp" + dòng `hint` "Ảnh 3 trên 5 · 14:32", `CloseButton`.
- Ảnh 366 rộng đúng tỉ lệ chụp, bo 24, bóng nhẹ; vuốt ngang để xem ảnh trước. Chấm trang dưới ảnh (đang xem = vạch 18 `accent`).
- Đáy: "Xóa ảnh" (`dangerText` trên nền `surface`, có xác nhận, xóa khỏi album; iOS hỏi thêm một lần bằng hộp thoại của máy) và "Chia sẻ ảnh" (primary, bảng chia sẻ của máy qua `expo-sharing`).
- Danh sách ảnh chỉ giữ trong lần mở app (`sessionPhotos`); ô ảnh vừa chụp trên Camera tắt khi chưa có ảnh. Xóa hết ảnh thì màn tự đóng.

### 6.13b Sửa theo phiếu Phase 4 lần 1

- **Màn xem trước của camera** đặt theo `previewRect` (frame.ts): hình 3:4 đúng tỉ lệ cảm biến, nhỏ nhất phủ kín khung ngắm, cùng tâm. Trước đây nó phủ cả màn hình dài nên ảnh bị phóng thêm ~1,6 lần và 1× của app hẹp như 1,6× của app Camera gốc. Ảnh chụp cắt theo khung trong hệ của màn xem trước.
- **Vuốt từ mép trái để quay lại** (`useEdgeSwipeBack`): màn thẻ học (dải 28 px) và Chỉnh pose (dải 16 px, vùng ảnh bắt đầu ở 12 px nên vuốt mép không cướp nét cọ). Màn trượt theo tay; thả quá 90 px hoặc vuốt nhanh thì quay lại.
- **Khung 9:16 (phiếu Phase 5 lần 4):** không vừa giữa hai thanh thì tràn ra sau các nút; mép trên đi qua giữa thanh trên, mép dưới đi qua giữa hàng nút chụp (`viewfinderRect` với `cut`). Khoảng giữa hai đường đó thấp hơn khung thì khung thấp lại, hai bên hở vài px.
- **Zoom:** giữ yên 250 ms trên cụm nút cũng hiện thước cuộn (giữ rồi kéo thì kéo luôn); chạm nhanh vẫn nhảy mức.
- **Cột công cụ:** chọn pose thì cột tự mở ra; nút Độ hiện luôn có số, kể cả 100.
- **Chụp:** chớp màn; ô ảnh vừa chụp hiện ảnh mới khi lưu xong. Không có ảnh bay từ khung ngắm vào ô (bỏ ở phiếu Phase 5b lần 8, mục 16.4: che khung ngắm lúc đang hướng dẫn).
- **Xem ảnh vừa chụp:** chấm trang đổi ngay trong lúc vuốt; hàng chấm mỗi ảnh một ô (rộng tối đa 300), chạm hoặc kéo trên hàng để tua nhanh. Nhiều ảnh thì chấm nhỏ lại.
- **Menu pose** rộng 200, chữ ngắn: Chụp · Sửa · Xóa; pose mẫu: Chụp · Tạo bản sao.
- **Chọn người:** ảnh nằm trong thẻ trắng nền `surfaceAlt`; người chưa chọn viền trắng nét đứt (dáng mẫu), đã chọn phủ `accent` 35% + viền trắng 3 px; mỗi người có huy hiệu số trên đầu (đã chọn thành dấu tích); dưới ảnh là hàng chip "Người 1, Người 2…" để chọn bằng tên.
- **Chọn người (vòng 6) — bước trên màn Đang xử lý:** vòng 3–5 thử đưa chọn người vào Chỉnh sửa (tab Người, rồi Cọ → Người) nhưng mỗi lần chạm phải dò lại dáng, chậm 0,5–1 giây, nên bỏ. Giờ tách xong thì ảnh trên màn Đang xử lý (không còn mờ) thành chỗ chạm: người được chọn phủ `accent` 35% + viền trắng 3 px, chưa chọn viền trắng nét đứt 2 px (`personPick.dash` 8/6); mặc định chọn hết. Card các bước có thêm bước **Chọn người** giữa "Tìm nét mặt" và "Vẽ dáng": đang ở bước này thì chấm vòng `accent` thay vòng quay, số `n/m` màu `accent` bên phải; dưới các bước là hai nút **Hủy** (`secondary`) · **Dùng n người** (primary, rộng 1.4 phần, tắt khi n = 0). Không có huy hiệu, không có dòng hướng dẫn.
- **Lấy màu từ ảnh:** viền xanh vẽ chồng lên preview (không đổi kích thước, hết giật); nút X ở góc preview để hủy và quay lại Bảng màu.

- **Số trên thanh kéo và cụm zoom** (`AnimatedText`): giá trị đầu lấy trên UI thread, gửi về JS một lần làm `defaultValue`, nên hiện ngay khi mở màn mà không đọc shared value lúc render.
- **Pose mẫu nhóm Selfie:** 7 ảnh chụp bằng camera trước, nhóm cuối của Pose mẫu (`assets/poses/source/selfie/selfie1–7.jpg`).

- **Chụp liên tục:** mỗi lần bấm một lần chớp màn (`shutterFlashMs`) và rung `capture`; ô ảnh vừa chụp không quay vòng chờ nữa, giữ ảnh cũ trong lúc bấm; ngừng bấm `cameraUi.burstSettleMs` (350 ms) và lưu xong thì ô hiện ảnh mới nhất kèm rung `saved`. Tối đa `cameraUi.burstMaxPending` (8) ảnh chờ lưu. Bấm lúc camera đang chụp: nhớ một lần bấm, hết hạn sau `cameraUi.burstTapTtlMs` (250 ms). Đổi camera: chờ ảnh đang chụp xong, rồi khóa nút chụp tới khi camera báo sẵn sàng (tối đa `cameraUi.switchReadyMs`).

### 6.14 Logo, icon app và màn mở app

Chốt qua `logo-design-skill` (canvas thiết kế, trang "Icon chốt + màn mở app").

- **Dấu:** chữ S tròn nét (người đang tạo dáng, chấm là đầu) đứng trong hai góc khung ngắm; phía sau là **bóng chữ S** lệch lên trái — dáng mẫu mà người thật đang khớp vào. Nói đúng việc app làm: camera + chụp theo dáng mẫu, và là chữ S của SnapShot.
- **Màu:** nền `camBg` `#05070D`, chữ S và khung trắng, bóng xanh nhạt `#60A5FA` (`camAccent`). Icon và màn mở app cùng một kiểu nên mở app vào Camera tối không bị chớp.
- **Bản gốc:** `assets/brand/` (`mark-on-dark.svg`, `mark-on-light.svg` — chữ S đen cho nền sáng, `icon.svg`). Dấu dựng trên lưới 256, nét đều, góc tay và chân không lệch góc chuẩn.
- **File trong app:** `assets/icon.png` (1024, kín nền, không bo góc); Android `android-icon-foreground.png` (dấu chiếm 62% để nằm trong vùng an toàn), nền là màu `#05070D`, `android-icon-monochrome.png` (một màu, bỏ bóng để không dính khối); `splash-icon.png` (dấu + chữ SnapShot Nunito ExtraBold, nền trong suốt); `favicon.png`.
- **Màn mở app:** plugin `expo-splash-screen` trong `app.json`, ảnh rộng 220, nền `#05070D`. Expo Go không hiện màn này (hiện icon thay); xem đúng khi build bản preview / production.
- Chữ S và bóng là nét tròn (stroke); khi cần bản cắt in, chuyển nét thành hình.

### 6.15 Trợ lý bố cục (Phase 5)

Chốt 2026-11-18 trên canvas thiết kế, trang "Phase 5 — Trợ lý bố cục", hàng "Bản chốt": **Kỹ thuật A · Gợi ý A · Nhận xét A · Thẻ học A**. Nghiệp vụ ở business-flow §6.

**Nút Bố cục** thay nút Lưới trên thanh trên của Camera, cùng chỗ, cùng cỡ 44. Lưới 3×3 và 4×4 là hai dòng của bảng Bố cục, nên mỗi lúc chỉ có một lớp kẻ (phiếu Phase 5 lần 2: tách lưới thành nút riêng thì lưới chồng lớp bố cục, rối mắt; thử đặt nút Bố cục cạnh cụm zoom ở lần 1 rồi bỏ). Đang tắt: icon `grid` trắng. Đang bật: nền `accent` như các nút đang bật khác; lưới: icon `grid` + huy hiệu 3 / 4 như nút Lưới cũ; kỹ thuật khác: hình nhỏ của kỹ thuật màu trắng. **Chạm nút khi đang bật: tắt ngay** (rung `snap`, viên "Đã tắt bố cục" 1,5 s ở chỗ dòng gợi ý); chạm khi đang tắt: mở bảng Bố cục (phiếu Phase 5 lần 7: cần tắt nhanh như kéo pose vào thùng rác). Đổi từ kỹ thuật này sang kỹ thuật khác: chạm hai lần (tắt rồi mở bảng). `accessibilityLabel` "Tắt bố cục <tên kỹ thuật>" / "Bố cục tắt".

**Bảng Bố cục (A — bảng kéo lên).** Chạm nút Bố cục thì bảng trượt lên từ đáy, nền `surface` 97%, bo trên 28, có vạch kéo; vuốt xuống, chạm nút đóng hoặc chạm ra ngoài thì đóng. Đầu bảng "Bố cục" (`head` cỡ 20) + `CloseButton` nhỏ. Mỗi dòng cao 52: ô 40 nền `surfaceAlt` vẽ hình nhỏ của kỹ thuật, tên (`label` 15) + mô tả một dòng (`caption` cỡ 13 nét `semibold`, `muted`); dòng đang chọn nền `accentSoft` + dấu tích `accent`. Chạm một dòng là chọn và đóng bảng. Đáy bảng là nút phụ "Học các kỹ thuật" mở tab Bố cục của Thư viện.

| Dòng | Mô tả | Phase |
|---|---|---|
| Tắt | Không có đường kẻ | 5 |
| Lưới 3×3 | Chỉ đường kẻ, không gợi ý | 5 |
| Lưới 4×4 | Lưới dày hơn, để căn thẳng | 5 |
| Quy tắc 1/3 | Mắt trên đường 1/3 | 5 |
| Đặt ở giữa | Người ở trục giữa | 5 |
| Lấp đầy khung | Người chiếm gần hết khung | 5 (phiếu lần 8; luật mới phiếu 5b lần 21) |
| Góc thấp | Kéo dài chân | 5 (hướng dẫn liên tục từ phiếu 5b lần 22) |
| Selfie | Máy cao hơn mắt | 5 (hướng dẫn liên tục từ phiếu 5b lần 22) |
| Nhóm người | Đầu so le, xếp tam giác | 5 |

**Lớp bố cục trên khung ngắm.** Đường kẻ `grid` (trắng 35%) 1 px như lưới cũ.
- 1/3: lưới 3×3, **không vẽ chấm** (phiếu Phase 5b lần 3, mục 11.5: bỏ chấm xanh ở mọi bố cục; trước đó có vòng đích 34 ở giao điểm trên gần mắt người mẫu và hai vòng nhỏ 14 khi chưa có pose). Giao điểm trên vẫn là điểm dính khi thả pose: mắt cách một giao điểm trên dưới `compositionUi.snapPointRadius` (28) thì dính vào điểm đó; chỉ gần một đường thì không dính. Mắt đã nằm trong vòng đích thì vòng ẩn (với 1/3, đường dẫn, đặt ở giữa), lệch ra thì hiện lại.
- Giữa: lưới 3×3 thêm trục dọc giữa, không chấm (phiếu Phase 5b lần 13, mục 21.6: chỉ một trục thì khung trống). Đang hướng dẫn thì dải đích đỏ nằm trên trục giữa.
- Nhóm: lưới 3×3, gợi ý qua viên hướng dẫn.
- Góc thấp, Selfie (phiếu 5b lần 22): lưới 3×3, không có dải đích (bốn bước đều là bước "khung"). Icon: "Hạ máy ngang hông, ngửa lên nhẹ", "Ngửa máy ít lại…", "Hạ máy xuống một chút" `arrow-down`; "Ngửa máy lên thêm…", "Giơ máy cao hơn mắt, chúc xuống mặt" `arrow-up`; "Lùi ra…", "Tiến lại gần…" `footprints`; "Duỗi tay xa hơn…" `hand`. Viên qua bước: "Đạt: góc ngửa vừa", "Đạt: thấy cả người", "Đạt: chân thấp trong khung"; "Đạt: máy cao hơn mắt", "Đạt: không cắt mặt", "Đạt: mặt không quá to". Dòng giới thiệu: "Hạ máy thấp, ngửa lên để thấy cả người", "Giơ máy cao hơn mắt, chúc xuống mặt" (có bộ tách người thì viên hướng dẫn hiện ngay và che dòng này, như các bố cục khác; đã hướng dẫn một lần thì không hiện lại, xem "Dòng giới thiệu" ở Hướng dẫn liên tục).
- **Sai camera:** viên ở chỗ dòng gợi ý, icon `switch-camera`: "Đổi sang camera sau để chụp góc thấp" / "Đổi sang camera trước để selfie". Chọn Selfie trong bảng Bố cục hoặc bấm Chụp thử thì app tự đổi camera nên không thấy viên này. Viên chỉ để đọc, không chạm được. Lúc sai camera, nút cạnh cụm zoom không làm gì: không rung, không chạy hướng dẫn, không hỏi tải bộ tách người (sửa sau QA lần 22, 2026-12-21).
- Lấp đầy: lưới 3×3, không có dải đích (ba bước đều là bước "khung": cỡ người, khoảng trên đầu, mép qua khớp; không có đường để đưa người tới). Câu: "Tiến lại gần để người lấp đầy khung" và "Tiến lại gần để mép khung không cắt ngang khớp" (icon `footprints`), "Ngửa máy lên để không cắt đỉnh đầu" (`arrow-up`), "Chúc máy xuống để bớt khoảng trống trên đầu" (`arrow-down`). Viên qua bước: "Đạt: người lấp đầy khung", "Đạt: khoảng trên đầu vừa đủ", "Đạt: mép khung không cắt ngang khớp". Cầm ngang (camera sau) dùng khung ngang như 1/3, Ở giữa, Nhóm (lớp vẽ trong `Turned`, phiếu 5b lần 21). Thẻ học: "Là gì" nói người chiếm gần hết khung, nền còn một ít, thường từ nửa người trở lên, đỉnh đầu sát mép trên, không cắt ngang khớp, đứng lệch cũng được; "Khi nào phá lệ" chỉ sang Đặt ở giữa hoặc Quy tắc 1/3 khi muốn giữ cảnh.

**Gợi ý (A — đích + một dòng).** Dòng gợi ý là viên 38 bo 19 ở đáy khung ngắm, nhưng không bao giờ thấp hơn mép trên cụm zoom (khung 9:16 tràn ra sau hàng nút chụp, đặt ở đáy khung thì bị nút che), nền `camBg` 72%, chữ trắng `label` cỡ 14, mũi tên `camAccent` chỉ hướng dời máy khi có. Chấm trắng 12 (viền tối) là mắt người khi đã có phân tích người, nét đứt trắng nối tới chấm đích. Mỗi lúc một dòng, giữ ổn định 0,5 s mới hiện (business-flow §6.4). **Đạt:** lưới đổi sang `camAccent`, chấm đích thành vòng đặc `camAccent` có dấu tích, viên gợi ý nền `camAccent` chữ `accentInk` "Đạt <kỹ thuật>", rung `haptic.levelReached` một lần; 1,5 s sau viên tự ẩn.

**Tự chọn (Phase 5b, bỏ).** Thay bằng gợi ý 2 kỹ thuật và hướng dẫn liên tục dưới đây.

**Bảng Bố cục một nhóm (2026-11-26).** Bố cục phụ (Đường chân trời, Đường dẫn, có từ 2026-11-23) đã bỏ theo người dùng: bảng Bố cục chỉ còn một danh sách (Tắt, Lưới 3×3, Lưới 4×4, Quy tắc 1/3, Đặt ở giữa, Lấp đầy khung, Góc thấp, Selfie, Nhóm người), không có tên nhóm; chạm là chọn và đóng bảng. Nút Bố cục không còn huy hiệu "+".

**Hướng dẫn liên tục (Phase 5b).** Bắt đầu khi chọn bố cục cần phân tích người (1/3, Ở giữa, Lấp đầy, Góc thấp, Selfie, Nhóm). Nút Kiểm tra bố cục thành trạng thái đang chạy: nền `camAccent`, icon `scan-search` `accentInk`; chạm: dừng (rung `snap`, viên "Đã dừng hướng dẫn" 1,5 s). Không hướng dẫn: chạm nút chạy lại hướng dẫn của bố cục đang bật (rung `selection`, nhãn "Hướng dẫn lại bố cục").
- **Viên hướng dẫn** ở chỗ dòng gợi ý, đáy viên cố định, **một dòng** (phiếu Phase 5b lần 3, mục 11.5): icon **mũi tên có chiều** của thao tác người chụp (`arrow-left/right/up/down`, `camAccent`) + chữ `label` 14 trắng, tối đa 2 dòng chữ: "← Đi/xoay máy qua trái để người đứng cột phải", "↓ Chúc/hạ máy xuống để mắt người trên cột trên". Tiêu chí khác: một dòng "hành động + kết quả" (tối đa 2 dòng chữ), icon theo thao tác (ngửa / chúc: `arrow-up` / `arrow-down`; tiến, lùi: `footprints`; nâng / hạ: `chevrons-up` / `chevrons-down`; cân máy: `rotate-ccw` / `rotate-cw`). Đổi câu: mờ ra / vào `motion.fast`, rung `selection` khi sang tiêu chí mới (không rung khi quay lại bước cũ với thao tác ngược, business-flow §6.10 "Chống đổi qua lại").
- **Ô bước** ngay trên viên (cách `space[1]`): cao `compositionUi.stepChipH` 24, bo tròn, nền `camHint`, "Bước 2/3" (`caption` 12 trắng) + 3 chấm nhắc (phiếu lần 2, mục 10.6.1).
- **Chiều dời máy** (phiếu Phase 5b lần 9, bạn chọn kiểu 6 trong 10 kiểu): **không vẽ mũi tên trên dải đích**; chiều chỉ là icon mũi tên ở đầu câu hướng dẫn. Không vẽ khung người, chấm mắt, chấm đích khi hướng dẫn (đều theo lượt chụp nên trễ, nhảy). Chụp kiểm tra khi máy yên `compositionUi.stillMs` 600 (con quay dưới `stillGyro` 0,05 rad/s, đang dời khi trên `moveGyro` 0,09); dời liền `guideMaxWaitMs` 5 s thì vẫn kiểm tra; máy dời từ lúc chụp thì bỏ lượt.
- **Tới đích:** viên đổi nền `camAccent`, dấu tích + "Đúng rồi, giữ yên máy" (`accentInk`), chấm nhắc ẩn. **Qua bước** (đúng 2 lượt liền): viên `camAccent` "Đạt: <tiêu chí>" `compositionUi.stepOkMs` (1,2 s), rung nhẹ, rồi câu của bước sau; ô bước sang số mới, chấm nhắc về 0. Mỗi tiêu chí chỉ có viên "Đạt: …" và rung `levelReached` **một lần** trong một lần hướng dẫn: vỡ rồi đạt lại (Góc thấp tiến ↔ lùi) thì chỉ sang câu của bước sau, có thể rung `selection` như câu mới (QA lần 22, 2026-12-21).
- **Dải đích:** đường đích của tiêu chí đang làm vẽ `camTarget` (#FF3B30) `focusStroke` 3, hai bên là dải `camTargetBand` (đỏ 22%) rộng đúng vùng đạt (ngưỡng × `GUIDE.enterBand`); đang đúng chờ xác nhận: đường `camAccent`, dải `camOkBand`. Đứng yên, không theo lượt chụp. Chụp kiểm tra khi máy yên `compositionUi.stillMs` 400; tối đa `guideMaxWaitMs` 5000 giữa hai lần.
- **Chấm nhắc:** trong ô bước, 3 chấm 6 cách 6 (mỗi bước nhắc tối đa 3 lần, sang bước khác đếm lại): chấm đã dùng `camInk`, chưa dùng `camInk` 30%. Lần nhắc: rung `warning`. Sau chấm thứ 3 (hoặc khi hai câu ngược nhau đổi qua lại 2 lần, lúc đó chấm có thể chưa đủ 3), quanh nút Kiểm tra bố cục chạy vòng tiến trình 2 px `camInk` giảm dần trong `compositionUi.guideGraceMs` (10 s).
- **Kết thúc:** đạt hết: như Đạt ở trên rồi dừng. Dừng giữa chừng: viên 3 s nền `camBg` 72%, hai dòng "Đạt: …" (dấu tích `camAccent`) và "Chưa đạt: …" (X trắng 70%); chưa đạt tiêu chí nào thì một dòng "Chưa đạt <tiêu chí đầu>". Cảnh không áp được: viên "Không tìm thấy người" (Nhóm: "chưa thấy nhóm người") 3 s. Nút về bình thường, lớp kẻ giữ nguyên.
- Bấm chụp: chụp ngay, hướng dẫn tiếp sau đó.
- **Đổi camera** lúc đang hướng dẫn (từ 2026-12-21, mọi bố cục): viên về "Đang kiểm tra bố cục", hướng dẫn chạy lại từ bước đầu khi camera mới sẵn sàng. Hướng dẫn đã dừng hoặc đã kết thúc thì không tự chạy (trừ Góc thấp, Selfie vừa sang đúng camera); sang sai camera thì viên đổi camera.
- **Dòng giới thiệu** (`t.composition.intro`, hiện `compositionUi.introMs` 4 s sau khi chọn bố cục, ở chỗ dòng gợi ý): bố cục đang bật đã có một lần hướng dẫn thì khi viên hướng dẫn / viên kết thúc tắt, dòng này **không hiện lại** (đọc như một câu bảo mới; Selfie: "Giơ máy cao hơn mắt, chúc xuống mặt" trùng câu của bước góc máy), tới khi đổi bố cục (QA lần 22, 2026-12-21).
- Hằng số: `GUIDE.reminders` 3, `GUIDE.remindGapMs` 2000, `GUIDE.loopReturns` 2 (`guidance.ts`); token `compositionUi.guideGraceMs` 10000, `guideIntervalMs` 1000, `stepChipH` 24.

**Nút cạnh cụm zoom (từ phiếu 5b lần 22):** tròn 44 nền `camGlass`, icon `scan-search` trắng, ngay bên phải cụm zoom (cách `compositionUi.checkGap` 8), cùng hàng; thước zoom mở ra (330 px) hoặc đang kéo pose thì mờ hẳn. Hiện khi đang bật bố cục có hướng dẫn (Tắt hay chỉ Lưới thì ẩn). Nhãn "Dừng hướng dẫn" lúc đang chạy, "Hướng dẫn lại bố cục" lúc không chạy. Chưa có bộ tách người: hộp thoại "Tải bộ tách người" (ghi số MB), tải xong chạy hướng dẫn; đang tải thì icon thành vòng quay. Kiểm tra một ảnh (khung người, chấm mắt, viên kết quả 5 s) **đã bỏ**.

**Nhận xét sau khi chụp (A — thẻ dưới ảnh)** ở Xem ảnh vừa chụp (§6.12). Ảnh thu còn 300×400 để chừa chỗ; lớp bố cục của kỹ thuật đã dùng vẽ lên ảnh. Dưới đầu màn, dòng `hint` thêm tên kỹ thuật ("Ảnh 3 trên 5 · Quy tắc 1/3"). Thẻ `surface` bo 24 dưới ảnh (cao tối thiểu 96 để ảnh không nhảy cỡ khi vuốt): 1–3 dòng, chưa đạt đứng trước (dòng chưa đạt nói luôn việc cần làm: "Người lệch khỏi trục giữa, dời máy để người vào giữa"), các dòng hiện dần lần lượt (`motion.in`, cách nhau `compositionUi.noteStagger` 60 ms), vừa phân tích xong mà mọi dòng đều đạt thì rung nhẹ một lần (vuốt lại ảnh cũ không rung); mỗi dòng một vòng 28 (đạt: dấu tích `accent` trên nền `accentSoft`; chưa đạt: X `danger` trên nền `danger` 16%) + câu ngắn (`label`). Không có dòng nào: "Ảnh theo đúng kỹ thuật đã chọn." Đang phân tích: vòng quay + "Đang xem bố cục". Chưa có bộ tách người: một câu + nút `soft` "Tải bộ tách người (x MB)", bấm mới tải (không tự tải). Không thấy người / lỗi: một câu (lỗi có nút Thử lại). Có khung cắt gợi ý thì cuối thẻ có nút `soft` "Xem khung cắt gợi ý": chế độ cắt — khung nét đứt `accent` trên ảnh, phần bị cắt bỏ phủ `popoverScrim`, thẻ ghi "Cắt theo khung xanh để đạt kỹ thuật", không vuốt sang ảnh khác; hai nút đáy "Ảnh gốc" (thoát) · "Lưu bản cắt" (lưu thành ảnh mới trong album, ảnh gốc giữ nguyên, BR-15; xong thì chuyển tới ảnh mới). Chạm ảnh để bật / tắt lớp bố cục. Ảnh chụp khi tắt bố cục hoặc chỉ bật Lưới 3×3 / 4×4: không có thẻ, màn như cũ.

**Thẻ học (A — tab Bố cục trong Thư viện).** Thư viện có tab thứ ba "Bố cục" sau "Pose mẫu", "Pose của bạn". Lưới 2 cột, 16 ô cao tối thiểu 128, nền `surface` bo 20: hình vẽ nhỏ (bản "đúng"), tên, nhãn "Có trên Camera" (`accent`) hoặc "Chỉ đọc" (`muted`); nút Thêm ảnh từ máy ẩn ở tab này. Chạm ô mở màn thẻ (`fullScreenModal`, `FlowHeader` "Bố cục", tên kỹ thuật cỡ `title` ở đầu nội dung để tên dài không đè nút Quay lại): hai hình sai / đúng cạnh nhau (hình vẽ SVG 3:4 nền `surfaceAlt`: người đơn giản, lưới, phần đạt màu `accent`, phần chưa đạt màu `danger`; ảnh thật thay sau), nhãn có icon X / dấu tích dưới mỗi hình (người vẽ theo biểu tượng người dùng chọn ở phiếu Phase 5 lần 5: viền một nét `ink`, đầu tròn tách khỏi thân, vai bo, tay có khe ở nách, vạch giữa hai chân; ngược sáng thì tối đặc); thẻ `surface` ba đoạn "Là gì", "Khi nào dùng", "Khi nào phá lệ"; mục "Nguồn" dưới thẻ: mỗi nguồn hai dòng, tên bài (`hint`, giữ nguyên tiếng Anh) và nơi đăng (`caption`, `muted`); không có link vì app chạy offline, link đầy đủ ở composition.md; vuốt từ mép trái (dải 28 px, `edgeSwipe`) để quay lại; nút primary đáy "Chụp thử" (nằm trên dải nền `bg` riêng ở đáy, nội dung cuộn dừng trên dải chứ không chạy dưới nút, để chữ không lọt ra quanh nút) đặt kỹ thuật rồi đóng thẻ và Thư viện về thẳng Camera (thẻ chỉ đọc bật Lưới 3×3, hoặc 1/3 với Khoảng trên đầu / Khoảng phía nhìn).

**Kiểm tra bố cục một ảnh (Phase 5a, chốt 2026-11-20; đã bỏ 2026-11-29, giữ lại làm lịch sử).** Nút tròn 44 nền `camGlass`, icon `scan-search` trắng, ngay bên phải cụm zoom (cách `compositionUi.checkGap` 8), cùng hàng. Chỉ hiện khi đang bật một kỹ thuật (không hiện khi Tắt, Lưới 3×3, Lưới 4×4). Thước zoom mở ra (330 px) hoặc đang kéo pose thì nút mờ hẳn. Chạm: rung `selection`, icon thành vòng quay; app chụp lặng một ảnh (không tiếng, không chớp màn), khoảng 1 s sau hiện kết quả trên khung ngắm `compositionUi.checkShowMs` (5 s) rồi tự ẩn: khung người chính viền trắng 1 px 70%, chấm mắt trắng 12 viền `camBg` 2 px, và một viên ở chỗ dòng gợi ý (thay viên gợi ý cảm biến trong lúc hiện): dòng chưa đạt đầu tiên (chữ như nhận xét sau khi chụp, icon `scan-search` `camAccent`), hoặc "Đạt <kỹ thuật>" nền `camAccent` có dấu tích và rung `levelReached` khi mọi dòng đạt. Không thấy người: "Không thấy người, tiến lại gần hoặc zoom vào". Lỗi: "Chưa kiểm tra được, thử lại". Viên dài thì xuống tối đa 2 dòng. Chưa có bộ tách người: hộp thoại hỏi tải (ghi số MB), không tự tải. Bấm chụp, đổi kỹ thuật, đổi camera lúc đang kiểm tra: bỏ lần kiểm tra, chụp ngay. Camera trước mà ảnh không lật như khung ngắm thì khung người và chấm mắt lật lại cho khớp. Cái app tìm thấy vẽ màu trắng, chỗ cần đặt (lớp bố cục) giữ màu xanh, để không lẫn. Kỹ thuật Đường chân trời: vẽ chân trời tìm được (nét liền `camInk` 2 px, kéo hết bề ngang khung, kể cả đoạn bị người che); Đường dẫn: vẽ các đường hội tụ (nét liền `camInk` 2 px) và vòng 34 viền `camInk` ở điểm hội tụ. Bản dev hiện thêm dòng nhỏ "Dò đường … ms" dưới viên (đo cổng Phase 5a), thêm "· Trời … ms" khi model trời chạy. Đường chân trời mà chưa có gói trời: hộp thoại "Tải bộ tìm trời" (ghi số MB) với hai nút "Kiểm tra bố cục ngay" (dò chỉ bằng đường thẳng) và "Tải bộ tìm trời".

**Mục "Gợi ý lúc ngắm" trong Cài đặt:** chốt sau cổng quyết định Phase 5 Bước 3 (chỉ cần nếu gợi ý lúc ngắm có phân tích người).

## 7. Accessibility

- Vùng chạm nhỏ nhất 44×44, kể cả ô màu (36 + hitSlop 4) và nút zoom (38 + hitSlop 3).
- Mọi `IconButton` có `accessibilityLabel` và `accessibilityState` (`selected` khi đang bật).
- Slider và thanh độ hiện có `accessibilityValue` bằng chữ ("Độ hiện pose, 60 phần trăm") và `accessibilityActions` tăng/giảm, vì thao tác giữ rồi kéo khó dùng với VoiceOver/TalkBack.
- Cột công cụ dời được bằng kéo; với trình đọc màn hình nó đứng yên, các nút đọc theo thứ tự trên xuống.
- Thước cân bằng đọc "Máy đã thẳng" một lần khi chuyển trạng thái.
- Không truyền đạt trạng thái chỉ bằng màu (§3.1).
- Tôn trọng Reduce Motion (§3.5) và cỡ chữ động (§3.3).

---

## 8. Checklist cho mỗi màn trước khi merge

- [ ] Chỉ dùng token trong `src/ui/tokens.ts`, không mã màu hay số rời
- [ ] Đúng một nút primary
- [ ] Không có màu tím; không gradient (trừ Bảng màu); bóng chỉ ở lớp nổi
- [ ] Đúng kiểu đầu màn (§6): mở đè = tiêu đề trái + Đóng; bước trong luồng = Quay lại + tên giữa
- [ ] Mọi chuỗi lấy từ `src/ui/strings.ts`, nhãn theo §5.2, không chữ tiếng Anh sót lại, không dấu chấm than
- [ ] Mọi số có `tabular-nums` và có đơn vị
- [ ] Chạm vào mọi điều khiển đều thấy phản hồi nhấn trong 90 ms
- [ ] Không có chuyển động tự chạy, không spring nảy
- [ ] Không setState trong lúc cử chỉ đang chạy (cột công cụ, thanh độ hiện, zoom đều là worklet)
- [ ] Bật Reduce Motion và cỡ chữ lớn nhất: không vỡ bố cục
- [ ] Mọi nút icon có `accessibilityLabel`

# SnapShot

> iOS and Android camera app for people who don't know how to pose: turn any photo into a pose to follow on the camera.
> Solo portfolio project in React Native and Expo. Photos never leave the phone.

App camera chụp theo dáng mẫu. App tách dáng người từ một ảnh, đặt dáng đó lên khung ngắm làm lớp hướng dẫn, rồi chụp người thật theo đúng dáng. Trợ lý bố cục hướng dẫn đặt người ở đâu trong khung và cầm máy góc nào theo các kỹ thuật của nghề ảnh.

> **Tên:** app đổi tên từ **TakeASnap** thành **SnapShot** ở Phase 4. Tên repo và thư mục vẫn là `TakeASnap`; file dữ liệu SQLite giữ tên `takeasnap.db` để không mất pose đã lưu.
> **Phạm vi v1:** iOS và Android từ một codebase, chạy trong Expo Go, giao diện tiếng Việt, xử lý ảnh hoàn toàn trên máy (không server), đồ án portfolio.

---

## Trạng thái

Bản làm lại (rebuild v1) trên nhánh `rebuild`. Bản cũ được tag `legacy-v0`.

| Phase | Nội dung | Trạng thái |
|---|---|---|
| 0 | Nền móng, spike tách người trong WebView | Xong |
| 1 | Pose engine, Chỉnh pose | Xong |
| 2 | Camera và overlay pose | Xong |
| 3 | Thư viện pose, chọn nhiều, cọ sửa viền | Xong (còn thử không có mạng) |
| 4 | Giao diện chụp ảnh và giao diện chung | Xong |
| 5 | Trợ lý bố cục: 6 kỹ thuật có hướng dẫn trên camera, nhận xét sau khi chụp, 19 thẻ học | Xong |
| 5a | Dò đường chân trời và đường dẫn trong ảnh (có cổng quyết định) | Đã làm, sau đó bỏ khỏi app vì dò chưa đủ chính xác |
| 5b | Tự chọn kỹ thuật bằng model AI tự huấn luyện (có cổng quyết định) | Không đạt cổng (73,2%, cần 75%), không đưa vào app |
| 5b (tiếp) | Hướng dẫn liên tục lúc ngắm, dùng được cả khi cầm máy ngang | Đang làm, thử từng bố cục trên điện thoại ([phiếu](docs/phase5b-test.md)) |
| 6 | Hoàn thiện portfolio | Chưa làm |

Phase 1–4 đạt trên iPhone 15 Pro Max và Android emulator Pixel_8a. Chi tiết và phiếu kiểm tra ở [docs/roadmap.md](docs/roadmap.md).

---

## Ba chức năng

| # | Chức năng | Làm gì |
|---|---|---|
| 1 | **Chụp theo pose** | Camera đủ điều khiển: flash, hẹn giờ, tỉ lệ khung, lưới, thước cân bằng, zoom, đổi camera. Pose nằm trên khung ngắm, kéo / phóng to / xoay cho khớp. Cột công cụ pose (chỉnh pose, độ hiện, lật ngang, giữ để ẩn) dời được bằng một ngón. Ảnh lưu vào album SnapShot, không kèm pose |
| 2 | **Tạo và chỉnh pose** | Chọn pose mẫu hoặc ảnh trong máy → tách người (ảnh nhiều người: chạm chọn người ngay trên màn xử lý) → chỉnh 4 tab: **Viền** (viền và nét mặt), **Phủ**, **Nền** (độ hiện người và nền), **Cọ** (thêm / xóa vùng người, hoàn tác không giới hạn) → lưu vào thư viện |
| 3 | **Trợ lý bố cục** | Chọn một trong 6 kỹ thuật (hoặc chỉ bật lưới 3×3, 4×4) → làm theo từng câu trên khung ngắm tới khi đạt → xem nhận xét và khung cắt gợi ý sau khi chụp. Có 19 thẻ học kỹ thuật |

### Trợ lý bố cục hướng dẫn thế nào

Khi bật một kỹ thuật, app chụp lặng từng ảnh nhỏ lúc máy đứng yên, đo vị trí người ngay trên máy rồi hiện một câu gồm thao tác và kết quả, ví dụ "Tiến lại gần để người lấp đầy khung". Đạt đủ tiêu chí thì hướng dẫn tự dừng; làm mãi không tiến bộ cũng dừng.

| Kỹ thuật | App kiểm tra | Cầm máy ngang |
|---|---|---|
| Quy tắc 1/3 | Người đứng đúng cột, mép khung không cắt ngang tay chân | Được |
| Đặt ở giữa | Máy thẳng, người ở trục giữa | Được |
| Lấp đầy khung | Người đủ lớn, khoảng trên đầu vừa đủ, mép khung không cắt ngang khớp | Được |
| Nhóm người | Cả nhóm trong khung, không cắt đầu ai, nhóm ở giữa | Được |
| Góc thấp | Góc ngửa của máy, theo cảm biến. Hướng dẫn liên tục đang làm | Chưa |
| Selfie | Góc máy so với mặt, theo cảm biến. Hướng dẫn liên tục đang làm | Chưa |

Cầm ngang chỉ dùng được với camera sau. Lời khuyên đến từ quy tắc nhiếp ảnh viết bằng TypeScript, có unit test; model chỉ tìm người, mắt và khớp. Chi tiết ở [business-flow.md §6](docs/business-flow.md#6-chức-năng-3--trợ-lý-bố-cục).

---

## Tài liệu

| File | Nội dung |
|---|---|
| [docs/business-flow.md](docs/business-flow.md) | Người dùng, thuật ngữ, bản đồ màn hình, luồng của 3 chức năng, quy tắc nghiệp vụ, mô hình dữ liệu, trạng thái và lỗi |
| [docs/roadmap.md](docs/roadmap.md) | Phạm vi, vì sao Expo Go đủ, kiến trúc, tách người bằng WebView, phân phối model, trợ lý bố cục, các phase và tiêu chí xong |
| [docs/design.md](docs/design.md) | Giao diện tối than chì + xanh trời: token màu / chữ / kích thước / motion, icon Lucide, component, chữ trên giao diện, bố cục từng màn |
| [docs/composition.md](docs/composition.md) | Nghiên cứu kỹ thuật bố cục chụp người bằng điện thoại, có nguồn (Phase 5) |
| [docs/phase5-bo-cuc.md](docs/phase5-bo-cuc.md) | Giải thích Trợ lý bố cục: là gì, dùng ra sao, làm thế nào, kết quả |
| [docs/phase5b-data.md](docs/phase5b-data.md) | Thử nghiệm model tự chọn kỹ thuật: dữ liệu, cách gán nhãn, kết quả từng vòng, vì sao không đạt cổng |
| [docs/spikes.md](docs/spikes.md) | Kết quả đo của Phase 0 |
| `docs/phase*-test.md` | Phiếu kiểm tra trên máy thật của từng phase |

Đọc theo thứ tự: business-flow → roadmap → design.

---

## Stack

Mọi thư viện đều chạy được trong **Expo Go**, không cần build native, không cần Mac.

| Phần | Công nghệ |
|---|---|
| App | Expo SDK 58, React Native 0.88, TypeScript strict |
| Điều hướng | `expo-router` |
| Camera, cảm biến | `expo-camera`, `expo-sensors` (thước cân bằng, góc máy) |
| Cử chỉ và animation | `react-native-gesture-handler` 3 (API hook) + `react-native-reanimated` 4 + `react-native-worklets` |
| Vẽ overlay, editor, lớp bố cục | `@shopify/react-native-skia` |
| Tách người | Model chạy trong `react-native-webview` ẩn: MediaPipe Multiclass + FaceLandmarker + PoseLandmarker (pose và bố cục) |
| Phân tích bố cục | `composition-critic` (repo riêng của dự án): trang chạy model, đo đặc trưng người, quy tắc nhận xét |
| Lưu trữ | `expo-sqlite`, `expo-file-system`, `expo-media-library`, `zustand` cho state phiên |
| Chữ, icon, rung | `@expo-google-fonts` (Nunito từ Phase 4, thay Urbanist), `lucide-react-native`, `expo-haptics` |

**Không cần server:** bản cũ gửi ảnh lên server Python để tách người. Bản mới chạy model ngay trên điện thoại, trong một WebView ẩn: cùng một code cho iOS và Android, ảnh không rời máy.

**Model tải một lần:** model không nằm trong repo. Lần đầu dùng mỗi chức năng, app tải model từ CDN gốc (phiên bản cố định), lưu vào `Paths.document/models/<gói>/` kèm manifest, từ đó chạy không cần mạng. Gói tách người khoảng 43,5 MB, dùng chung cho tạo pose và trợ lý bố cục, xóa được trong Cài đặt. Pose mẫu đã tách sẵn nên không cần tải.

**Nâng cấp sau này:** phần tách người đi qua interface `Segmenter`. Khi chuyển sang dev build, có thể thay bằng Apple Vision / ML Kit mà không phải sửa phần còn lại ([roadmap.md §0](docs/roadmap.md#đường-nâng-cấp-sau-này)).

---

## Cấu trúc thư mục

```
src/app/                   # màn hình (expo-router): Camera, Thư viện, Chỉnh pose, Xem ảnh, Thẻ học, Cài đặt; spike/ là màn thử nghiệm
src/features/camera/       # khung ngắm, overlay pose, zoom, chụp và lưu ảnh
src/features/pose/         # tạo pose từ ảnh, thư viện, chọn nhiều, cọ sửa viền
src/features/composition/  # kỹ thuật bố cục, hướng dẫn lúc ngắm, nhận xét sau khi chụp, thẻ học
src/features/settings/     # cài đặt lưu trên máy
src/engine/                # tách người (WebView), contour, cọ, quản lý model tải về
src/gestures/              # useTransformGesture dùng chung
src/ui/                    # tokens.ts, strings.ts, easing.ts, component dùng chung
src/db/                    # SQLite migration
src/lib/                   # haptics, điều hướng
assets/poses/              # 32 ảnh pose mẫu và samples.json tính sẵn
scripts/                   # build-sample-poses.mts (tính sẵn pose mẫu), p5b-*.mts (gom và duyệt dữ liệu Phase 5b)
docs/                      # tài liệu dự án
```

---

## Chạy app

Cần:
- **Node 24** (Expo SDK 58 cần Node ≥ 22.13). Máy dùng nvm-windows: `nvm install 24.22.2` rồi `nvm use 24.22.2`.
- **Expo Go** trên điện thoại (App Store / Play Store), bản hỗ trợ SDK 58.
- Máy tính và điện thoại dùng chung Wi-Fi.
- **Git** và quyền đọc repo `composition-critic`: `npm install` lấy thư viện này từ GitHub, repo đang để riêng tư nên chưa có quyền thì cài sẽ lỗi.

```bash
npm install
npx expo start
npm run check        # typecheck + lint + test, chạy trước khi commit
```

- **iPhone:** mở app Camera, quét mã QR trong terminal.
- **Android:** mở Expo Go, quét mã QR. Emulator của Android Studio: nhấn `a` trong terminal.
- Wi-Fi chặn kết nối giữa các máy (mạng trường, công ty): chạy `npx expo start --tunnel`.

App mở thẳng vào Camera. Lần đầu tạo pose từ ảnh trong máy hoặc dùng hướng dẫn bố cục cần có mạng để tải bộ tách người.

Lưu ý: Expo Go trên App Store chỉ chạy được SDK mới nhất. Khi Expo Go cập nhật, project phải nâng SDK theo.

---

## Quy ước

- Nhánh: làm trên `rebuild`, merge vào `main` theo từng đợt. Bản cũ ở tag `legacy-v0`.
- Mọi màu, cỡ chữ, khoảng cách, thời gian animation lấy từ `src/ui/tokens.ts` ([design.md §3](docs/design.md#3-token)). Mọi chuỗi giao diện lấy từ `src/ui/strings.ts`, chỉ tiếng Việt.
- Trong giao diện chỉ gọi là **pose**. "Segment" chỉ xuất hiện trong code ([business-flow.md §2](docs/business-flow.md#2-thuật-ngữ-dùng-thống-nhất-trong-code-ui-và-tài-liệu)).
- Chỉ dùng thư viện có sẵn trong Expo Go hoặc JS thuần. Quy tắc đầy đủ cho người và agent ở [AGENTS.md](AGENTS.md).

## Nguồn và license

Đồ án portfolio, phi thương mại.
- 32 ảnh pose mẫu trong `assets/poses/source/` (5 nhóm, nhóm Selfie cho camera trước): dùng cho mục đích portfolio.
- Model và thư viện bên thứ ba khác: ghi đầy đủ ở Phase 6.

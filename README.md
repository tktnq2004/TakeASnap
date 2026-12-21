# SnapShot

**Tiếng Việt** · [English](README.en.md)

> iOS and Android camera app for people who don't know how to pose: turn any photo into a pose to follow on the camera, and get live composition guidance while you shoot.
> Solo portfolio project in React Native and Expo. All image processing runs on the phone; photos never leave it.

**SnapShot** là app chụp ảnh giúp người không biết tạo dáng và không rành bố cục. Bạn chọn một dáng mẫu, dáng đó hiện mờ trên màn hình chụp để người được chụp đứng theo. Khi bật trợ lý bố cục, app nói từng bước nên cầm máy thế nào cho tới khi ảnh đạt.

<p align="center">
  <img src="docs/images/readme/camera-pose.jpg" width="240" alt="Màn hình chụp, dáng mẫu hiện mờ trên khung ngắm">
  <img src="docs/images/readme/composition-picker.jpg" width="240" alt="Bảng chọn bố cục: lưới, quy tắc 1/3, đặt ở giữa, lấp đầy khung, góc thấp, selfie, nhóm người">
  <img src="docs/images/readme/editor.jpg" width="240" alt="Màn chỉnh pose: đổi màu viền, độ dày, lớp phủ, cọ sửa vùng người">
</p>

- **Bạn không rành kỹ thuật:** đọc phần [Dùng SnapShot thế nào](#dùng-snapshot-thế-nào).
- **Bạn làm kỹ thuật:** đọc phần [Cho người làm kỹ thuật](#cho-người-làm-kỹ-thuật).

---

## Dùng SnapShot thế nào

App mở thẳng vào màn hình chụp. Có ba việc chính: **chụp theo dáng mẫu**, **lấy dáng từ ảnh của bạn**, và **nhờ trợ lý bố cục chỉ cách cầm máy**.

### 1. Chụp theo dáng mẫu

<img src="docs/images/readme/library.jpg" width="220" align="right" alt="Thư viện pose mẫu chia theo chủ đề">

1. Chạm ô tròn ở cột công cụ bên phải màn hình chụp (chưa chọn dáng thì ô có dấu cộng) để mở **Thư viện pose**. Dáng mẫu chia theo chủ đề: quán cà phê, trường học, đường phố, du lịch, selfie.
2. Chạm một dáng. App quay về màn hình chụp, đường viền của dáng hiện mờ trên khung ngắm.
3. Dùng một ngón kéo dáng tới chỗ cần, hai ngón để phóng to hoặc xoay.
4. Người được chụp đứng sao cho khớp với đường viền, rồi bấm nút chụp.

Ảnh lưu vào album **SnapShot** trong máy. Đường viền chỉ để ngắm, không dính vào ảnh.

<br clear="right">

### 2. Lấy dáng từ ảnh của bạn

<img src="docs/images/readme/editor.jpg" width="220" align="right" alt="Màn chỉnh pose với bốn tab Viền, Phủ, Nền, Cọ">

1. Trong Thư viện, chạm **Thêm ảnh từ máy** và chọn một ảnh có người, ví dụ ảnh bạn thấy đẹp trên mạng.
2. App tự tách người khỏi nền. Ảnh nhiều người thì chạm vào người bạn muốn lấy dáng.
3. Chỉnh cho dễ nhìn ở bốn tab:
   - **Viền:** màu và độ dày đường viền, có thể hiện cả nét mặt.
   - **Phủ:** tô màu lên vùng người.
   - **Nền:** cho người và nền hiện rõ hay mờ.
   - **Cọ:** tô thêm hoặc xóa bớt chỗ app tách chưa đúng.
4. Chạm **Lưu pose**. Dáng mới nằm trong tab **Pose của bạn**, dùng như dáng mẫu.

<br clear="right">

### 3. Nhờ trợ lý bố cục

<img src="docs/images/readme/composition-picker.jpg" width="220" align="right" alt="Bảng chọn bố cục">

1. Trên màn hình chụp, chạm nút lưới ở thanh trên cùng để mở bảng **Bố cục**.
2. Chọn một kỹ thuật, ví dụ **Quy tắc 1/3** hay **Selfie**. Muốn có đường kẻ mà không cần hướng dẫn thì chọn **Lưới 3×3**.
3. Hướng máy về phía người. App hiện từng câu ngắn, ví dụ "Xoay máy sang trái để người đứng đúng cột" hay "Tiến lại gần để người lấp đầy khung". Làm theo từng câu.
4. Khi hiện **Đạt**, bấm chụp. Mở ảnh vừa chụp để xem nhận xét: chỗ nào đã tốt, chỗ nào nên sửa lần sau, có khi kèm khung cắt gợi ý.

| Kỹ thuật | App giúp bạn |
|---|---|
| Quy tắc 1/3 | Đặt người lệch sang một bên, mép ảnh không cắt ngang tay chân |
| Đặt ở giữa | Máy thẳng, người đứng giữa khung |
| Lấp đầy khung | Người chiếm gần hết ảnh, không thừa khoảng trên đầu |
| Nhóm người | Cả nhóm trong khung, không cắt đầu ai |
| Góc thấp | Hạ máy, ngửa lên để chân trông dài hơn, vẫn thấy cả người |
| Selfie | Giơ máy cao hơn mắt, không cắt mặt, mặt không bị méo |

<br clear="right">

### 4. Học bố cục

<p>
  <img src="docs/images/readme/learn.jpg" width="220" alt="Danh sách thẻ học bố cục">
  <img src="docs/images/readme/lesson.jpg" width="220" alt="Thẻ học Quy tắc 1/3 với hình đúng và hình sai">
</p>

Thư viện có tab **Bố cục** với 19 thẻ học. Mỗi thẻ có một hình đúng, một hình sai, và giải thích kỹ thuật là gì, khi nào dùng, khi nào nên phá lệ. Thẻ nào có trên Camera thì có nút **Chụp thử** để mở máy với kỹ thuật đó bật sẵn.

### Câu hỏi thường gặp

- **Ảnh của tôi có bị gửi lên mạng không?** Không. Mọi xử lý ảnh chạy ngay trên điện thoại, không có máy chủ nào nhận ảnh.
- **Có cần mạng không?** Chỉ cần ở lần đầu tạo dáng từ ảnh hoặc dùng trợ lý bố cục: app tải bộ tách người khoảng 43,5 MB một lần. Sau đó dùng không cần mạng. Dáng mẫu có sẵn, không cần tải.
- **Dùng trên điện thoại nào?** iPhone và Android. Giao diện tiếng Việt.
- **Cài thế nào?** App **chưa có trên App Store và CH Play**. Hiện app chạy qua Expo Go, một ứng dụng xem thử của Expo, và cần một máy tính có mã nguồn chạy kèm (xem [Chạy app](#chạy-app)). Bản dùng thử cài thẳng lên máy đang được chuẩn bị.

---

## Cho người làm kỹ thuật

### Điểm kỹ thuật chính

- **AI trên máy, không server, vẫn chạy trong Expo Go.** Expo Go không cho thêm module native. Vì vậy model tách người chạy trong một `react-native-webview` ẩn, gắn một lần ở `_layout`: MediaPipe Multiclass tách người, FaceLandmarker tìm nét mặt, PoseLandmarker tìm 33 khớp. App và iOS / Android dùng chung một code. File model gửi vào trang dưới dạng base64 chia nhỏ rồi thành `blob:` / `modelAssetBuffer`, vì WKWebView chặn `file://`. Mọi lời gọi đi qua interface `Segmenter`, sau này đổi sang Apple Vision / ML Kit mà không phải sửa phần còn lại.
- **Model tải một lần, phiên bản cố định.** Model không nằm trong repo. Lần đầu dùng mỗi chức năng, app tải từ CDN gốc với phiên bản cố định, lưu vào `Paths.document/models/<gói>/` kèm manifest, rồi chạy offline. Gói tách người khoảng 43,5 MB, xóa được trong Cài đặt.
- **Hướng dẫn bố cục liên tục.** Lúc máy đứng yên, app chụp lặng một ảnh nhỏ, đo người, mắt và khớp, đọc thêm góc máy từ cảm biến. Sau đó một máy trạng thái chọn **một** câu "thao tác + kết quả" cho tiêu chí đầu tiên chưa đạt. Máy trạng thái có xác nhận hai lượt, nhắc tối đa ba lần rồi tự dừng, luật chống đổi qua lại, tạm dừng khi cầm máy ngang và khung xoay theo hướng cầm. Lời khuyên là quy tắc nhiếp ảnh viết bằng TypeScript có unit test; model chỉ tìm người.
- **Đo trên ảnh thật trước khi đưa lên máy.** Mỗi luật được chạy qua mô phỏng người dùng (tay yên, tay run, tay nhanh) trên vài nghìn khung cắt từ ảnh thật, đếm tỉ lệ Đạt, Đạt sai, câu đổi chiều và tự dừng. Ví dụ Góc thấp: tay yên Đạt 96,9%, tay nhanh 80,2%, không thêm lần Đạt sai nào sau lần sửa gần nhất. Tính năng không đạt thì bỏ: dò đường chân trời (Phase 5a) và model tự chọn kỹ thuật (Phase 5b, 73,2% so với cổng 75%) đều đã bị bỏ khỏi app.
- **Cử chỉ và vẽ mượt.** Gesture Handler 3 (API hook, callback là worklet) và Reanimated 4 cho kéo, phóng to, xoay dáng. Skia vẽ đường viền, lớp phủ, cọ sửa vùng người và lớp bố cục.
- **Thư viện phân tích bố cục tách riêng.** [`composition-critic`](#stack) là repo riêng của dự án (đang để riêng tư). Nó chứa trang WebView chạy model, phần đo đặc trưng người, các quy tắc nhận xét dùng chung cho hướng dẫn lúc ngắm và nhận xét sau khi chụp, cùng bộ đo độ đúng (93% trên 1.553 khung cắt có đáp án).

### Kiến trúc

```mermaid
flowchart LR
  subgraph Phone["Điện thoại (Expo Go)"]
    UI["Màn hình<br/>expo-router"] --> Cam["Camera<br/>expo-camera + Skia overlay"]
    UI --> Lib["Thư viện, Chỉnh pose<br/>SQLite + file"]
    Cam -->|ảnh nhỏ lúc máy yên| Guide["Hướng dẫn bố cục<br/>guidance.ts"]
    Sensors["Cảm biến<br/>expo-sensors"] --> Guide
    Guide --> Seg["Segmenter<br/>useSegmenter()"]
    Lib --> Seg
    Seg <-->|base64, JSON| WV["WebView ẩn<br/>MediaPipe: người, mặt, khớp"]
    Guide --> Critic["composition-critic<br/>quy tắc nhận xét"]
  end
  CDN["CDN gốc<br/>(tải model một lần)"] -.-> WV
```

### Trạng thái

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
| 5b (tiếp) | Hướng dẫn liên tục lúc ngắm, dùng được cả khi cầm máy ngang | Xong. 1/3, Ở giữa, Lấp đầy, Nhóm đã thử trên điện thoại; Góc thấp, Selfie mới thử bằng mô phỏng ([phiếu](docs/phase5b-test.md)) |
| 6 | Hoàn thiện portfolio, bản dùng thử công khai | Chưa làm |

Phase 1–4 đạt trên iPhone 15 Pro Max và Android emulator Pixel_8a. Chi tiết và phiếu kiểm tra ở [docs/roadmap.md](docs/roadmap.md).

### Kiểm thử

| Lớp | Nội dung |
|---|---|
| Unit test (Jest) | 295 test: luật hướng dẫn, máy trạng thái, cảm biến, contour, cọ, token giao diện |
| `composition-critic` | 71 test cho quy tắc nhận xét; bộ đo độ đúng trên 1.553 khung cắt có đáp án |
| Mô phỏng | Người dùng giả lập (tay yên, tay run, tay nhanh) trên ảnh thật, cho từng kỹ thuật |
| Máy thật | Phiếu kiểm tra từng phase: iPhone 15 Pro Max, Android |

`npm run check` chạy typecheck, lint và Jest; phải đạt trước mỗi commit.

### Stack

Mọi thư viện đều chạy được trong **Expo Go**, không cần build native, không cần Mac.

| Phần | Công nghệ |
|---|---|
| App | Expo SDK 58, React Native 0.88, TypeScript strict |
| Điều hướng | `expo-router` |
| Camera, cảm biến | `expo-camera`, `expo-sensors` (thước cân bằng, góc máy) |
| Cử chỉ và animation | `react-native-gesture-handler` 3 (API hook) + `react-native-reanimated` 4 + `react-native-worklets` |
| Vẽ overlay, editor, lớp bố cục | `@shopify/react-native-skia` |
| Tách người | Model chạy trong `react-native-webview` ẩn: MediaPipe Multiclass + FaceLandmarker + PoseLandmarker |
| Phân tích bố cục | `composition-critic` (repo riêng của dự án): trang chạy model, đo đặc trưng người, quy tắc nhận xét |
| Lưu trữ | `expo-sqlite`, `expo-file-system`, `expo-media-library`, `zustand` cho state phiên |
| Chữ, icon, rung | `@expo-google-fonts` (Nunito), `lucide-react-native`, `expo-haptics` |

### Cấu trúc thư mục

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

### Chạy app

Cần:
- **Node 24** (Expo SDK 58 cần Node ≥ 22.13). Máy dùng nvm-windows: `nvm install 24.22.2` rồi `nvm use 24.22.2`.
- **Expo Go** trên điện thoại (App Store / Play Store), bản hỗ trợ SDK 58.
- Máy tính và điện thoại dùng chung Wi-Fi.
- **Git** và quyền đọc repo `composition-critic`: `npm install` lấy thư viện này từ GitHub. Repo đang để riêng tư nên chưa có quyền thì cài sẽ lỗi.

```bash
npm install
npx expo start
npm run check        # typecheck + lint + test, chạy trước khi commit
```

- **iPhone:** mở app Camera, quét mã QR trong terminal.
- **Android:** mở Expo Go, quét mã QR. Emulator của Android Studio: nhấn `a` trong terminal.
- Wi-Fi chặn kết nối giữa các máy (mạng trường, công ty): chạy `npx expo start --tunnel`.

Lần đầu tạo pose từ ảnh trong máy hoặc dùng hướng dẫn bố cục cần có mạng để tải bộ tách người. Expo Go trên App Store chỉ chạy được SDK mới nhất; khi Expo Go cập nhật, project phải nâng SDK theo.

### Tài liệu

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

### Quy ước

- Tên: app đổi tên từ **TakeASnap** thành **SnapShot** ở Phase 4. Tên repo và thư mục vẫn là `TakeASnap`; file dữ liệu SQLite giữ tên `takeasnap.db` để không mất pose đã lưu.
- Nhánh: làm trên `rebuild`, merge vào `main` theo từng đợt. Bản cũ ở tag `legacy-v0`.
- Mọi màu, cỡ chữ, khoảng cách, thời gian animation lấy từ `src/ui/tokens.ts` ([design.md §3](docs/design.md#3-token)). Mọi chuỗi giao diện lấy từ `src/ui/strings.ts`, chỉ tiếng Việt.
- Trong giao diện chỉ gọi là **pose**. "Segment" chỉ xuất hiện trong code ([business-flow.md §2](docs/business-flow.md#2-thuật-ngữ-dùng-thống-nhất-trong-code-ui-và-tài-liệu)).
- Chỉ dùng thư viện có sẵn trong Expo Go hoặc JS thuần. Quy tắc đầy đủ cho người và agent ở [AGENTS.md](AGENTS.md).

---

## Nguồn và license

Đồ án portfolio, phi thương mại. [Chính sách quyền riêng tư](docs/privacy.md).
- 32 ảnh pose mẫu trong `assets/poses/source/` (5 nhóm, nhóm Selfie cho camera trước): ảnh từ Pexels, dùng theo [Pexels License](https://www.pexels.com/license/) (miễn phí, kể cả thương mại). Tác giả và trang gốc từng ảnh: [assets/poses/CREDITS.md](assets/poses/CREDITS.md).
- MediaPipe của Google (Apache 2.0) cho tách người, nét mặt và khung xương; model tải thẳng từ CDN gốc, không nằm trong repo.
- Ảnh chụp màn hình trong README chụp trên Android emulator, cảnh phòng là camera ảo của emulator.
- Thư viện bên thứ ba khác: ghi đầy đủ ở Phase 6.

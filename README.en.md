# SnapShot

[Tiếng Việt](README.md) · **English**

> iOS and Android camera app for people who don't know how to pose: turn any photo into a pose to follow on the camera, and get live composition guidance while you shoot.
> Solo portfolio project in React Native and Expo. All image processing runs on the phone; photos never leave it.

**SnapShot** helps people who can't pose and don't know composition take better photos. Pick a sample pose and it appears as a faint outline on the viewfinder, so the person being photographed can match it. Turn on the composition assistant and the app tells you, one step at a time, how to hold the phone until the shot is right.

<p align="center">
  <img src="docs/images/readme/camera-pose.jpg" width="240" alt="Camera screen with a pose outline on the viewfinder">
  <img src="docs/images/readme/composition-picker.jpg" width="240" alt="Composition picker: grids, rule of thirds, centred, fill the frame, low angle, selfie, group">
  <img src="docs/images/readme/editor.jpg" width="240" alt="Pose editor: outline colour, thickness, fill, brush to fix the person mask">
</p>

- **Not technical?** Read [How to use SnapShot](#how-to-use-snapshot).
- **Engineer or recruiter?** Read [For engineers](#for-engineers).

The app's interface is in Vietnamese. Below, each on-screen label is given in English with the Vietnamese text in brackets. The project docs in `docs/` are also in Vietnamese.

---

## How to use SnapShot

The app opens straight into the camera. It does three main things: **shoot with a sample pose**, **make a pose from your own photo**, and **let the composition assistant guide how you hold the phone**.

### 1. Shoot with a sample pose

<img src="docs/images/readme/library.jpg" width="220" align="right" alt="Sample pose library grouped by theme">

1. Tap the round button in the tool column on the right of the camera screen to open the **Pose library** (*Thư viện pose*). When no pose is selected, the button shows a plus sign. Sample poses are grouped by theme: café, school, street, travel, selfie.
2. Tap a pose. The app returns to the camera, with the pose outline shown faintly on the viewfinder.
3. Drag the pose with one finger; pinch or twist with two fingers to resize or rotate it.
4. The person being photographed lines up with the outline. Press the shutter.

Photos are saved to a **SnapShot** album on the phone. The outline is only a guide and is not part of the photo.

<br clear="right">

### 2. Make a pose from your own photo

<img src="docs/images/readme/editor.jpg" width="220" align="right" alt="Pose editor with four tabs">

1. In the library, tap **Add photo from device** (*Thêm ảnh từ máy*) and choose a photo with a person in it, for example a shot you liked online.
2. The app separates the person from the background. If there are several people, tap the one whose pose you want.
3. Adjust it in four tabs:
   - **Outline** (*Viền*): outline colour and thickness; can also show the facial features.
   - **Fill** (*Phủ*): colour over the person.
   - **Background** (*Nền*): how visible the person and the background are.
   - **Brush** (*Cọ*): paint in or erase parts the app got wrong.
4. Tap **Save pose** (*Lưu pose*). The new pose appears under **Your poses** (*Pose của bạn*) and works like a sample pose.

<br clear="right">

### 3. Use the composition assistant

<img src="docs/images/readme/composition-picker.jpg" width="220" align="right" alt="Composition picker">

1. On the camera screen, tap the grid button in the top bar to open **Composition** (*Bố cục*).
2. Pick a technique, such as **Rule of thirds** (*Quy tắc 1/3*) or **Selfie**. For lines without guidance, pick **3×3 grid** (*Lưới 3×3*).
3. Point the phone at the person. The app shows one short instruction at a time, such as "Turn the phone left so the person stands on the correct column" or "Move closer so the person fills the frame". Follow each one.
4. When it says **Passed** (*Đạt*), take the photo. Open the photo to see feedback: what worked, what to fix next time, and sometimes a suggested crop.

| Technique | What the app helps with |
|---|---|
| Rule of thirds | Person placed to one side, no frame edge cutting through arms or legs |
| Centred | Phone level, person on the centre line |
| Fill the frame | Person takes up most of the photo, not too much space above the head |
| Group | Whole group in the frame, nobody's head cut off |
| Low angle | Phone held low and tilted up so legs look longer, whole person still in view |
| Selfie | Phone above eye level, face not cut off, face not distorted |

<br clear="right">

### 4. Learn composition

<p>
  <img src="docs/images/readme/learn.jpg" width="220" alt="List of composition lessons">
  <img src="docs/images/readme/lesson.jpg" width="220" alt="Rule of thirds lesson with a right and a wrong example">
</p>

The library has a **Composition** (*Bố cục*) tab with 19 lesson cards. Each card shows a right and a wrong example and explains what the technique is, when to use it and when to break it. Techniques available on the camera have a **Try it** (*Chụp thử*) button that opens the camera with that technique switched on.

### FAQ

- **Are my photos uploaded anywhere?** No. All image processing runs on the phone; there is no server that receives photos.
- **Do I need an internet connection?** Only the first time you make a pose from a photo or use the composition assistant: the app downloads a person-segmentation pack of about 43.5 MB once. After that it works offline. Sample poses are built in.
- **Which phones?** iPhone and Android. The interface is in Vietnamese.
- **How do I install it?** The app is **not yet on the App Store or Google Play**. It currently runs through Expo Go, Expo's preview app, with a computer running the source code alongside it (see [Run the app](#run-the-app)). An installable public test build is being prepared.

---

## For engineers

### Engineering highlights

- **On-device AI with no server, still inside Expo Go.** Expo Go can't load extra native modules, so the segmentation models run in a hidden `react-native-webview`, mounted once in `_layout`: MediaPipe Multiclass for the person mask, FaceLandmarker for facial features, PoseLandmarker for 33 body joints. One code path serves iOS and Android. Model files are sent into the page as base64 chunks and turned into `blob:` URLs / `modelAssetBuffer`, because WKWebView blocks `file://`. Every call goes through a `Segmenter` interface, so a later move to Apple Vision / ML Kit won't touch the rest of the app.
- **Models downloaded once, at pinned versions.** No model is committed to the repo. The first time a feature needs one, the app downloads it from the original CDN at a pinned version, stores it under `Paths.document/models/<pack>/` with a manifest, and runs offline from then on. The segmentation pack is about 43.5 MB and can be deleted in Settings.
- **Continuous composition guidance.** While the phone is still, the app silently takes a small frame, measures the person, eyes and joints, and reads the camera angle from the motion sensors. A state machine then picks **one** "action + outcome" sentence for the first criterion not yet met. It handles two-check confirmation, at most three reminders before stopping, a guard against flip-flopping instructions, pausing when the phone is turned sideways, and a frame that rotates with the hold. The advice is photography rules written in TypeScript with unit tests; the models only find the person.
- **Measured on real photos before it reaches a phone.** Each rule runs through simulated users (steady, shaky and fast hands) on thousands of crops from real photos. The simulations count success rate, false successes, instruction reversals and give-ups. For example, low angle reaches the goal for 96.9% of steady users and 80.2% of fast users, with no new false successes after the latest fix. Features that miss the bar are removed: horizon detection (Phase 5a) and a self-trained technique classifier (Phase 5b, 73.2% against a 75% gate) were both dropped from the app.
- **Smooth gestures and drawing.** Gesture Handler 3 (hook API, worklet callbacks) and Reanimated 4 drive dragging, pinching and rotating the pose. Skia draws the outline, fill, mask brush and composition overlays.
- **Composition analysis as a separate library.** `composition-critic` is a separate repo of this project, currently private. It holds the WebView page that runs the models, the person feature measurements, and the review rules shared by live guidance and post-shot feedback. It also has an accuracy benchmark: 93% on 1,553 labelled crops.

### Architecture

```mermaid
flowchart LR
  subgraph Phone["Phone (Expo Go)"]
    UI["Screens<br/>expo-router"] --> Cam["Camera<br/>expo-camera + Skia overlay"]
    UI --> Lib["Library, pose editor<br/>SQLite + files"]
    Cam -->|small frame while still| Guide["Composition guidance<br/>guidance.ts"]
    Sensors["Motion sensors<br/>expo-sensors"] --> Guide
    Guide --> Seg["Segmenter<br/>useSegmenter()"]
    Lib --> Seg
    Seg <-->|base64, JSON| WV["Hidden WebView<br/>MediaPipe: person, face, joints"]
    Guide --> Critic["composition-critic<br/>review rules"]
  end
  CDN["Original CDN<br/>(models downloaded once)"] -.-> WV
```

### Status

The rebuild (v1) lives on the `rebuild` branch. The old version is tagged `legacy-v0`.

| Phase | Scope | Status |
|---|---|---|
| 0 | Foundations, WebView segmentation spike | Done |
| 1 | Pose engine, pose editor | Done |
| 2 | Camera and pose overlay | Done |
| 3 | Pose library, multi-select, mask brush | Done (offline test pending) |
| 4 | Camera UI and shared UI | Done |
| 5 | Composition assistant: 6 techniques with on-camera guidance, post-shot feedback, 19 lessons | Done |
| 5a | Horizon and leading-line detection (with a decision gate) | Built, then removed: detection not accurate enough |
| 5b | Self-trained model to pick the technique (with a decision gate) | Missed the gate (73.2%, needed 75%), not shipped |
| 5b (cont.) | Continuous guidance while framing, including landscape | Done. Thirds, centred, fill and group tested on phones; low angle and selfie tested by simulation only ([test sheet](docs/phase5b-test.md)) |
| 6 | Portfolio polish, public test build | Not started |

Phases 1–4 passed on an iPhone 15 Pro Max and an Android emulator (Pixel_8a). Details and test sheets are in [docs/roadmap.md](docs/roadmap.md).

### Testing

| Layer | What |
|---|---|
| Unit tests (Jest) | 295 tests: guidance rules, state machine, sensors, contour, brush, UI tokens |
| `composition-critic` | 71 tests for the review rules; accuracy benchmark on 1,553 labelled crops |
| Simulation | Simulated users (steady, shaky, fast) on real photos, per technique |
| Real devices | A test sheet per phase on iPhone 15 Pro Max and Android |

`npm run check` runs typecheck, lint and Jest, and must pass before every commit.

### Stack

Every library runs inside **Expo Go**: no native build, no Mac needed.

| Area | Technology |
|---|---|
| App | Expo SDK 58, React Native 0.88, strict TypeScript |
| Navigation | `expo-router` |
| Camera, sensors | `expo-camera`, `expo-sensors` (level, camera angle) |
| Gestures and animation | `react-native-gesture-handler` 3 (hook API) + `react-native-reanimated` 4 + `react-native-worklets` |
| Overlay, editor and composition drawing | `@shopify/react-native-skia` |
| Person segmentation | Models in a hidden `react-native-webview`: MediaPipe Multiclass + FaceLandmarker + PoseLandmarker |
| Composition analysis | `composition-critic` (separate project repo): model page, person features, review rules |
| Storage | `expo-sqlite`, `expo-file-system`, `expo-media-library`, `zustand` for session state |
| Type, icons, haptics | `@expo-google-fonts` (Nunito), `lucide-react-native`, `expo-haptics` |

### Project structure

```
src/app/                   # screens (expo-router): Camera, Library, Pose editor, Photo review, Lessons, Settings; spike/ holds experiment screens
src/features/camera/       # viewfinder, pose overlay, zoom, capture and save
src/features/pose/         # make a pose from a photo, library, multi-select, mask brush
src/features/composition/  # techniques, live guidance, post-shot feedback, lessons
src/features/settings/     # on-device settings
src/engine/                # segmentation (WebView), contour, brush, downloaded model management
src/gestures/              # shared useTransformGesture
src/ui/                    # tokens.ts, strings.ts, easing.ts, shared components
src/db/                    # SQLite migrations
src/lib/                   # haptics, navigation
assets/poses/              # 32 sample pose photos and precomputed samples.json
scripts/                   # build-sample-poses.mts (precompute sample poses), p5b-*.mts (Phase 5b data collection and review)
docs/                      # project docs (Vietnamese)
```

### Run the app

You need:
- **Node 24** (Expo SDK 58 needs Node ≥ 22.13). With nvm-windows: `nvm install 24.22.2`, then `nvm use 24.22.2`.
- **Expo Go** on the phone (App Store / Play Store), a version that supports SDK 58.
- The computer and the phone on the same Wi-Fi.
- **Git** and read access to the `composition-critic` repo: `npm install` fetches it from GitHub. The repo is private, so the install fails without access.

```bash
npm install
npx expo start
npm run check        # typecheck + lint + tests, run before committing
```

- **iPhone:** open the Camera app and scan the QR code in the terminal.
- **Android:** open Expo Go and scan the QR code. For an Android Studio emulator, press `a` in the terminal.
- If the Wi-Fi blocks device-to-device traffic (school or office networks), run `npx expo start --tunnel`.

Making a pose from your own photo or using composition guidance for the first time needs an internet connection to download the segmentation pack. Expo Go on the App Store only runs the latest SDK, so the project must upgrade whenever Expo Go does.

### Docs (Vietnamese)

| File | Contents |
|---|---|
| [docs/business-flow.md](docs/business-flow.md) | Users, glossary, screen map, flows of the 3 features, business rules, data model, states and errors |
| [docs/roadmap.md](docs/roadmap.md) | Scope, why Expo Go is enough, architecture, WebView segmentation, model delivery, composition assistant, phases and exit criteria |
| [docs/design.md](docs/design.md) | Dark graphite + sky-blue UI: colour / type / size / motion tokens, Lucide icons, components, UI copy, per-screen layout |
| [docs/composition.md](docs/composition.md) | Research on composition techniques for phone portraits, with sources (Phase 5) |
| [docs/phase5-bo-cuc.md](docs/phase5-bo-cuc.md) | The composition assistant explained: what it is, how to use it, how it works, results |
| [docs/phase5b-data.md](docs/phase5b-data.md) | The technique-classifier experiment: data, labelling, results per round, why it missed the gate |
| [docs/spikes.md](docs/spikes.md) | Phase 0 measurements |
| `docs/phase*-test.md` | Real-device test sheets per phase |

Suggested order: business-flow → roadmap → design.

### Conventions

- Name: the app was renamed from **TakeASnap** to **SnapShot** in Phase 4. The repo and folder keep `TakeASnap`, and the SQLite file keeps `takeasnap.db` so saved poses are not lost.
- Branches: work happens on `rebuild` and is merged into `main` in batches. The old version is at tag `legacy-v0`.
- Every colour, font size, spacing and animation duration comes from `src/ui/tokens.ts` ([design.md §3](docs/design.md#3-token)). Every UI string comes from `src/ui/strings.ts`, Vietnamese only.
- The UI only ever says **pose**; "segment" appears only in code ([business-flow.md §2](docs/business-flow.md#2-thuật-ngữ-dùng-thống-nhất-trong-code-ui-và-tài-liệu)).
- Only libraries bundled in Expo Go, or pure JS. Full rules for people and agents are in [AGENTS.md](AGENTS.md).

---

## Sources and licence

Portfolio project, non-commercial. [Privacy policy](docs/privacy.md).
- 32 sample pose photos in `assets/poses/source/` (5 groups, the Selfie group for the front camera): photos from Pexels, used under the [Pexels License](https://www.pexels.com/license/) (free, commercial use included). Photographer and source page for each photo: [assets/poses/CREDITS.md](assets/poses/CREDITS.md).
- Google MediaPipe (Apache 2.0) for person segmentation, facial features and body joints; models are downloaded from the original CDN and are not in the repo.
- README screenshots were taken on an Android emulator; the room is the emulator's virtual camera scene.
- Other third-party libraries: full credits in Phase 6.

import { J, type Joint, type PhotoFeatures, reviewPhoto, RULE } from 'composition-critic';

import { t } from '@/ui/strings';

import {
  type Check,
  flipX,
  GUIDE,
  type GuideState,
  guideLines,
  initialGuide,
  isGuidedMain,
  type Measure,
  measure,
  step,
  stepOf,
} from '../guidance';
import { guideTilt, SENSOR, sensorHint } from '../sensor';
import { requestPick, takePick } from '../pick';
import { cameraFits, guideAfterFlip, landscapeOk, pickAction } from '../techniques';

const G = 9.81;
const rad = (d: number) => (d * Math.PI) / 180;

/** 33 khớp khuất; `set` gán khớp thấy rõ. */
function joints(set: Record<number, [number, number]>): Joint[] {
  return Array.from({ length: 33 }, (_, i) => {
    const p = set[i];
    return p ? { x: p[0], y: p[1], v: 0.95 } : { x: 0, y: 0, v: 0 };
  });
}

const features = (
  box: [number, number, number, number],
  j: Joint[] | null,
  eye: { x: number; y: number } | null,
): PhotoFeatures => ({
  aspect: 3 / 4,
  people: [{ box, area: (box[2] - box[0]) * (box[3] - box[1]) }],
  main: 0,
  eye,
  joints: j,
  facing: null,
  heads: [],
});

/**
 * Người toàn thân đứng giữa khung: mắt ở `eyeY`, cổ chân ở `ankle`, gót / mũi chân thấp hơn cổ chân
 * `drop`. `missing`: khớp không thấy.
 */
function standing(eyeY: number, ankle: number, drop = 0.03, missing: number[] = []) {
  const set: Record<number, [number, number]> = {
    [J.eyeL]: [0.48, eyeY],
    [J.eyeR]: [0.52, eyeY],
    [J.shoulderL]: [0.44, eyeY + 0.08],
    [J.shoulderR]: [0.56, eyeY + 0.08],
    [J.kneeL]: [0.47, (eyeY + ankle) / 2 + 0.15],
    [J.kneeR]: [0.53, (eyeY + ankle) / 2 + 0.15],
    [J.ankleL]: [0.47, ankle],
    [J.ankleR]: [0.53, ankle],
    [J.heelL]: [0.47, ankle + drop * 0.6],
    [J.heelR]: [0.53, ankle + drop * 0.6],
    [J.footL]: [0.45, ankle + drop],
    [J.footR]: [0.55, ankle + drop],
  };
  for (const i of missing) delete set[i];
  const top = eyeY - 0.06;
  return features([0.4, Math.max(0, top), 0.6, Math.min(1, ankle + drop)], joints(set), {
    x: 0.5,
    y: eyeY,
  });
}

const LOW = { main: 'low' } as const;
const SELFIE = { main: 'selfie' } as const;
const checks = (m: Measure): Check[] => (m.kind === 'checks' ? m.checks : []);
const byId = (m: Measure, id: Check['id']) => checks(m).find((c) => c.id === id)!;
const first = (m: Measure) => checks(m).find((c) => !c.ok) ?? null;
const text = (c: Check, front = false) => guideLines(c, front)[0]!.text;

/** Chạy nhiều lượt cùng một kết quả đo. */
function runTurns(s: GuideState, m: (i: number) => Measure, n: number, t0 = 0) {
  let state = s;
  for (let i = 0; i < n; i++) state = step(state, m(i), t0 + i * 1000).state;
  return state;
}

describe('Góc thấp, Selfie có hướng dẫn liên tục', () => {
  it('trong GUIDED_MAIN, không có khung ngang', () => {
    expect(isGuidedMain('low')).toBe(true);
    expect(isGuidedMain('selfie')).toBe(true);
    expect(landscapeOk('low')).toBe(false);
    expect(landscapeOk('selfie')).toBe(false);
  });

  it('đúng camera: Selfie camera trước, Góc thấp camera sau', () => {
    expect(cameraFits('selfie', true)).toBe(true);
    expect(cameraFits('selfie', false)).toBe(false);
    expect(cameraFits('low', false)).toBe(true);
    expect(cameraFits('low', true)).toBe(false);
    expect(cameraFits('thirds', true)).toBe(true);
  });

  it('chọn bố cục (bảng Bố cục, Chụp thử): Selfie trên camera sau thì đổi camera, còn lại hướng dẫn', () => {
    expect(pickAction('selfie', false)).toBe('switch');
    expect(pickAction('selfie', true)).toBe('guide');
    // Góc thấp trên camera trước: không đổi camera, `guideFor` không chạy, viên nhắc đổi camera.
    expect(pickAction('low', true)).toBe('guide');
    expect(pickAction('thirds', false)).toBe('guide');
  });

  it('đổi camera: đang hướng dẫn thì chạy lại, mọi bố cục; Góc thấp / Selfie cả khi chưa chạy', () => {
    // QA lần 22 (D6): 1/3, Ở giữa, Lấp đầy, Nhóm trước đây dừng hẳn khi đổi camera.
    for (const t of ['thirds', 'center', 'fill', 'group'] as const) {
      expect(guideAfterFlip(t, true, true)).toBe(true);
      expect(guideAfterFlip(t, false, true)).toBe(true);
      // Người dùng đã dừng, hoặc hướng dẫn đã kết thúc: không tự chạy.
      expect(guideAfterFlip(t, true, false)).toBe(false);
    }
    expect(guideAfterFlip('selfie', true, false)).toBe(true);
    expect(guideAfterFlip('low', false, false)).toBe(true);
    // Sang camera sai với bố cục: không chạy.
    expect(guideAfterFlip('low', true, true)).toBe(false);
    expect(guideAfterFlip('selfie', false, true)).toBe(false);
  });

  it('Chụp thử từ thẻ học: Camera nhận bố cục một lần khi quay về', () => {
    expect(takePick()).toBeNull();
    requestPick('selfie');
    expect(takePick()).toBe('selfie');
    expect(takePick()).toBeNull();
  });
});

describe('measure Góc thấp: máy thẳng → góc ngửa → thấy cả người → chân sát mép dưới', () => {
  const ok = standing(0.2, 0.88);

  it('bốn bước theo thứ tự; đúng hết thì không bước nào chưa đạt', () => {
    const m = measure(LOW, ok, 0, false, undefined, false, 20);
    expect(checks(m).map((c) => c.id)).toEqual(['level', 'lowPitch', 'lowBody', 'lowFeet']);
    expect(first(m)).toBeNull();
  });

  it('máy nghiêng: bước máy thẳng, nghiêng về phía ngược lại', () => {
    const c = first(measure(LOW, ok, 6, false, undefined, false, 20))!;
    expect(c.id).toBe('level');
    expect(c.action).toBe('rotateCcw');
  });

  it('góc ngửa theo SENSOR.lowMin / lowMax: chưa ngửa → hạ máy, ngửa quá → ngửa ít lại', () => {
    const under = byId(measure(LOW, ok, 0, false, undefined, false, SENSOR.lowMin - 4), 'lowPitch');
    expect(under.ok).toBe(false);
    expect(under.action).toBe('lowUp');
    expect(text(under)).toBe('Hạ máy ngang hông, ngửa lên nhẹ');
    // Lệch theo độ, nhỏ dần khi ngửa thêm (tiến bộ).
    expect(under.error).toBeCloseTo(4);
    const over = byId(measure(LOW, ok, 0, false, undefined, false, SENSOR.lowMax + 5), 'lowPitch');
    expect(over.action).toBe('pitchLess');
    expect(text(over)).toBe('Ngửa máy ít lại một chút');
    // Đọc cảm biến: vào tới mép khoảng là đạt, không cần vào sâu.
    const edge = byId(measure(LOW, ok, 0, false, undefined, false, SENSOR.lowMin), 'lowPitch');
    expect(edge.ok).toBe(true);
    expect(edge.action).toBeNull();
  });

  it('góc ngửa đã đạt: rung ra ngoài khoảng tới SENSOR.hysteresis vẫn giữ', () => {
    // Chân còn xa mép dưới: hướng dẫn chưa dừng.
    const far = standing(0.3, 0.75);
    const at = (p: number) => () => measure(LOW, far, 0, false, undefined, false, p);
    let s = runTurns(initialGuide(), at(20), 2);
    expect(s.passed).toContain('lowPitch');
    s = runTurns(s, at(SENSOR.lowMin - SENSOR.hysteresis + 0.5), 1, 2000);
    expect(s.passed).toContain('lowPitch');
    s = runTurns(s, at(SENSOR.lowMin - SENSOR.hysteresis - 1), 1, 3000);
    expect(s.passed).not.toContain('lowPitch');
    expect(s.current?.id).toBe('lowPitch');
  });

  it('thấy cả người: chân bị cắt mà đầu còn chỗ → ngửa máy ít lại; góc ngửa sát lowMin → lùi ra', () => {
    // Máy ngang hông, đứng xa: ngửa nhiều là chân ra ngoài, lùi ra không với tới.
    const at = (ankle: number, pitch: number) =>
      byId(measure(LOW, standing(0.2, ankle), 0, false, undefined, false, pitch), 'lowBody');
    const cut = at(0.95, 20);
    expect(cut.ok).toBe(false);
    expect(cut.action).toBe('tiltLess');
    expect(guideLines(cut)).toEqual([{ text: 'Ngửa máy ít lại để thấy cả chân', dir: 'down' }]);
    // Ngửa ít lại (hay lùi ra) thì chân lên: lệch nhỏ dần.
    expect(at(0.93, 20).error).toBeLessThan(cut.error);
    // Góc ngửa đã sát mốc dưới của bước góc ngửa: không bảo ngửa ít lại nữa.
    const flat = at(0.95, SENSOR.lowMin + GUIDE.lowTiltLess - 1);
    expect(flat.action).toBe('back');
    expect(text(flat)).toBe('Lùi ra để thấy cả người');
  });

  describe('thấy cả người: không thấy cổ chân (ngửa sẵn nhiều, chân ra ngoài hẳn)', () => {
    const FEET = [J.ankleL, J.ankleR, J.heelL, J.heelR, J.footL, J.footR];
    /** Mắt ở `eyeY` (đỉnh vùng người cao hơn 0,06), vùng người xuống tới `bottom`. */
    const at = (eyeY: number, bottom: number, pitch: number, missing: number[] = FEET) => {
      const f = standing(eyeY, 1.1, 0.03, missing);
      f.people[0]!.box[3] = bottom;
      return byId(measure(LOW, f, 0, false, undefined, false, pitch), 'lowBody');
    };
    const top = 0.06 + RULE.headTouch;
    const roomy = GUIDE.lowTiltBlind + top + 0.05;

    it('vùng người chạm mép dưới, trên đầu còn nhiều chỗ → ngửa máy ít lại', () => {
      const c = at(roomy, 1, 32);
      expect(c.ok).toBe(false);
      expect(c.action).toBe('tiltLess');
      expect(text(c)).toBe('Ngửa máy ít lại để thấy cả chân');
      // Không thấy cả gối (lệch 1), hay chỉ mất một bên chân: cũng vậy.
      expect(at(roomy, 1, 32, [...FEET, J.kneeL, J.kneeR])).toMatchObject({
        error: 1,
        action: 'tiltLess',
      });
      const f = standing(roomy, 0.88, 0.03, [J.ankleL, J.heelL, J.footL]);
      f.people[0]!.box[3] = 1;
      expect(byId(measure(LOW, f, 0, false, undefined, false, 32), 'lowBody').action).toBe(
        'tiltLess',
      );
    });

    it('vùng người không chạm mép dưới (chân bị che, khung xương hụt) → lùi ra', () => {
      expect(at(roomy, 0.95, 32).action).toBe('back');
    });

    it('vùng người chạm mép trái / phải (cổ chân khuất ở mép bên) → lùi ra', () => {
      // Trên đầu còn nhiều chỗ nhưng ngửa ít lại không đưa cổ chân vào từ mép bên (QA lần 22, lỗi A).
      for (const side of [0, 2] as const) {
        const f = standing(roomy, 1.1, 0.03, FEET);
        f.people[0]!.box[3] = 1;
        f.people[0]!.box[side] = side ? 1 : 0;
        const c = byId(measure(LOW, f, 0, false, undefined, false, 32), 'lowBody');
        expect(c.action).toBe('back');
        expect(text(c)).toBe('Lùi ra để thấy cả người');
      }
    });

    it('góc ngửa đã gần lowMin → lùi ra, chừa một lần xoay nhanh như khi thấy cổ chân', () => {
      const min = SENSOR.lowMin + GUIDE.lowTiltLess;
      expect(at(roomy, 1, min - 1).action).toBe('back');
      expect(at(roomy, 1, min).action).toBe('tiltLess');
    });

    it('trên đầu không còn nhiều chỗ (GUIDE.lowTiltBlind) → lùi ra', () => {
      expect(at(GUIDE.lowTiltBlind + top - 0.01, 1, 32).action).toBe('back');
      expect(at(GUIDE.lowTiltBlind + top + 0.01, 1, 32).action).toBe('tiltLess');
    });
  });

  it('thấy cả người: đầu chạm mép trên mà chân còn chỗ → ngửa máy lên thêm; cả hai cắt → lùi ra', () => {
    const f = standing(0.3, 0.7);
    f.people[0]!.box[1] = 0;
    const c = byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowBody');
    expect(c.action).toBe('tiltMore');
    expect(text(c)).toBe('Ngửa máy lên thêm để không cắt đầu');
    // Góc ngửa không còn chỗ (bước góc ngửa sẽ vỡ): lùi ra.
    const high = measure(LOW, f, 0, false, undefined, false, SENSOR.lowMax - GUIDE.lowTiltRoom + 1);
    expect(byId(high, 'lowBody').action).toBe('back');
    // Đầu chạm mép trên và chân bị cắt: lùi ra.
    const both = standing(0.3, 0.95);
    both.people[0]!.box[1] = 0;
    expect(byId(measure(LOW, both, 0, false, undefined, false, 20), 'lowBody').action).toBe('back');
  });

  it('thấy cả người: một cổ chân không thấy → chưa đạt; không thấy cả gối → lệch lớn nhất', () => {
    const one = standing(0.2, 0.85, 0.03, [J.ankleL, J.heelL, J.footL]);
    expect(byId(measure(LOW, one, 0, false, undefined, false, 20), 'lowBody').ok).toBe(false);
    const none = standing(0.2, 0.85, 0.03, [J.ankleL, J.kneeL, J.heelL, J.footL]);
    const c = byId(measure(LOW, none, 0, false, undefined, false, 20), 'lowBody');
    expect(c.ok).toBe(false);
    expect(c.error).toBe(1);
  });

  it('thấy cả người: đỉnh đầu ra ngoài mép trên → chưa đạt', () => {
    // Mắt sát mép trên, vùng người chạm mép: đỉnh đầu đoán từ mắt đã ra ngoài.
    const f = standing(0.05, 0.85);
    expect(f.people[0]!.box[1]).toBe(0);
    const c = byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowBody');
    expect(c.ok).toBe(false);
    expect(c.action).toBe('back');
  });

  it('không có khung xương: không bao giờ Đạt', () => {
    const f = { ...ok, joints: null };
    let s = initialGuide();
    for (let i = 0; i < 20; i++) {
      s = step(s, measure(LOW, f, 0, false, undefined, false, 20), i * 1000).state;
    }
    expect(s.status).not.toBe('reached');
    expect(byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowBody').ok).toBe(false);
  });

  it('chân sát mép dưới: điểm thấp nhất bàn chân cách mép dưới quá ngưỡng → tiến lại gần', () => {
    const far = byId(measure(LOW, standing(0.3, 0.75), 0, false, undefined, false, 20), 'lowFeet');
    expect(far.ok).toBe(false);
    expect(far.action).toBe('closer');
    expect(text(far)).toBe('Tiến lại gần để chân sát mép dưới');
    // Mũi chân ở 0,78: cách mép dưới 0,22.
    expect(far.error).toBeCloseTo(0.22 - GUIDE.lowFeetGap);
    // Tiến lại gần: chân xuống dần, lệch nhỏ dần.
    const nearer = byId(
      measure(LOW, standing(0.3, 0.8), 0, false, undefined, false, 20),
      'lowFeet',
    );
    expect(nearer.error).toBeLessThan(far.error);
    // Mũi chân ở 0,91: đạt (cổ chân 0,88 vẫn trên mốc 0,92 của bước thấy cả người).
    expect(byId(measure(LOW, ok, 0, false, undefined, false, 20), 'lowFeet').ok).toBe(true);
  });

  it('thấy cả người: vùng người chạm mép trên (tay giơ, tóc) → chưa đạt dù đỉnh đầu đoán còn trong', () => {
    const f = standing(0.3, 0.85);
    f.people[0]!.box[1] = 0;
    const c = byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowBody');
    expect(c.ok).toBe(false);
    expect(c.action).toBe('back');
  });

  it('thấy cả người: cổ chân sát mép bên; không thấy mũi chân thì cần cách mép một bàn chân', () => {
    const at = (x: number, toe: boolean) => {
      const f = standing(0.2, 0.85, 0.03, toe ? [] : [J.footL]);
      f.joints![J.ankleL] = { x, y: 0.85, v: 0.95 };
      f.joints![J.heelL] = { x, y: 0.87, v: 0.95 };
      if (toe) f.joints![J.footL] = { x: x + 0.03, y: 0.88, v: 0.95 };
      return byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowBody');
    };
    expect(at(GUIDE.lowSide / 2, true).ok).toBe(false);
    expect(at(GUIDE.lowSide + 0.02, true).ok).toBe(true);
    expect(at(GUIDE.lowSide + 0.02, false).ok).toBe(false);
    expect(at(GUIDE.lowFoot + 0.02, false).ok).toBe(true);
  });

  it('chân sát mép dưới: đầu hết chỗ phía trên → ngửa máy lên thêm, góc ngửa đã sát lowMax thì đạt', () => {
    // Đỉnh vùng người cách mép trên 0,03, bàn chân còn cách mép dưới 0,2: tiến lại gần là cắt đầu.
    const f = standing(0.09, 0.77);
    expect(f.people[0]!.box[1]).toBeLessThanOrEqual(GUIDE.lowRoom);
    const c = byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowFeet');
    expect(c.ok).toBe(false);
    expect(c.action).toBe('tiltMore');
    expect(guideLines(c)).toEqual([{ text: 'Ngửa máy lên thêm để chân sát mép dưới', dir: 'up' }]);
    const atMax = measure(LOW, f, 0, false, undefined, false, SENSOR.lowMax - 1);
    expect(byId(atMax, 'lowFeet').ok).toBe(true);
    expect(byId(atMax, 'lowFeet').action).toBeNull();
    // Viên kết thúc không nói chắc là chân sát mép dưới.
    expect(t.composition.guide.done.lowFeet).toBe('chân thấp trong khung');
  });

  it('chân sát mép dưới: cổ chân sát mép bên → ngửa máy lên thêm, không bảo tiến lại gần', () => {
    const f = standing(0.3, 0.7, 0.03, [J.footL, J.heelL]);
    f.joints![J.ankleL] = { x: GUIDE.lowFoot + 0.03, y: 0.7, v: 0.95 };
    const c = byId(measure(LOW, f, 0, false, undefined, false, 20), 'lowFeet');
    expect(c.ok).toBe(false);
    expect(c.action).toBe('tiltMore');
    // Cổ chân xa mép bên: tiến lại gần như thường.
    const mid = byId(measure(LOW, standing(0.3, 0.7), 0, false, undefined, false, 20), 'lowFeet');
    expect(mid.action).toBe('closer');
  });

  it('thấy cả người, vùng người chạm mép trên: lệch nhỏ dần khi lùi ra (tính là tiến bộ)', () => {
    const near = standing(0.12, 0.9);
    const far = standing(0.18, 0.84);
    for (const f of [near, far]) f.people[0]!.box[1] = 0;
    const a = byId(measure(LOW, near, 0, false, undefined, false, 20), 'lowBody');
    const b = byId(measure(LOW, far, 0, false, undefined, false, 20), 'lowBody');
    expect(a.ok).toBe(false);
    expect(b.error).toBeLessThan(a.error - 0.015);
  });

  it('đạt hết: dừng, viên "Đạt Góc thấp", 4 bước', () => {
    let s = initialGuide();
    s = step(s, measure(LOW, standing(0.3, 0.75), 0, false, undefined, false, 20), 0).state;
    // Lượt đầu: mọi bước còn đợi xác nhận, đang ở bước 1/4.
    expect(stepOf(s)).toEqual({ index: 1, total: 4 });
    s = step(s, measure(LOW, standing(0.3, 0.75), 0, false, undefined, false, 20), 1000).state;
    expect(s.current?.id).toBe('lowFeet');
    expect(stepOf(s)).toEqual({ index: 4, total: 4 });
    s = runTurns(s, () => measure(LOW, ok, 0, false, undefined, false, 20), 2, 2000);
    expect(s.status).toBe('reached');
    expect(t.composition.guide.reached(t.composition.names.low)).toBe('Đạt Góc thấp');
  });

  it('nhận xét sau khi chụp: không có dòng thừa khoảng trên đầu', () => {
    // Người thấp trong khung (trời phía trên): dòng chung "Thừa khoảng trên đầu" đi ngược Góc thấp.
    const f = standing(0.5, 0.88);
    const ids = reviewPhoto('low', f).notes.map((n) => n.id);
    expect(ids).toContain('feetIn');
    expect(ids).not.toContain('headroomBig');
  });
});

/** Mặt chụp cận: giữa hai mắt ở (x, y), hai mắt cách `gap` bề ngang khung. */
function face(x: number, y: number, gap: number) {
  const j = joints({
    [J.nose]: [x, y + gap / 2],
    [J.eyeL]: [x - gap / 2, y],
    [J.eyeR]: [x + gap / 2, y],
  });
  return features([0.1, Math.max(0, y - 0.3), 0.9, 1], j, { x, y });
}

describe('measure Selfie: máy thẳng → góc máy → không cắt mặt → mặt không quá to', () => {
  const ok = face(0.5, 0.42, 0.1);

  it('bốn bước theo thứ tự; đúng hết thì không bước nào chưa đạt', () => {
    const m = measure(SELFIE, ok, 0, true, undefined, false, -20);
    expect(checks(m).map((c) => c.id)).toEqual([
      'level',
      'selfiePitch',
      'selfieFace',
      'selfieSize',
    ]);
    expect(first(m)).toBeNull();
  });

  it('góc máy theo SENSOR.selfieMin / selfieMax', () => {
    const flat = byId(measure(SELFIE, ok, 0, true, undefined, false, 0), 'selfiePitch');
    expect(flat.ok).toBe(false);
    expect(flat.action).toBe('raiseDown');
    expect(text(flat, true)).toBe('Giơ máy cao hơn mắt, chúc xuống mặt');
    const steep = byId(measure(SELFIE, ok, 0, true, undefined, false, -50), 'selfiePitch');
    expect(steep.action).toBe('lower');
    expect(text(steep, true)).toBe('Hạ máy xuống một chút');
    const edge = measure(SELFIE, ok, 0, true, undefined, false, SENSOR.selfieMax);
    expect(byId(edge, 'selfiePitch').ok).toBe(true);
  });

  it('không cắt mặt: đỉnh đầu, cằm hoặc hai bên ra ngoài → duỗi tay xa hơn', () => {
    for (const f of [face(0.5, 0.15, 0.1), face(0.5, 0.92, 0.1), face(0.05, 0.42, 0.1)]) {
      const c = byId(measure(SELFIE, f, 0, true, undefined, false, -20), 'selfieFace');
      expect(c.ok).toBe(false);
      expect(c.action).toBe('reach');
      expect(text(c, true)).toBe('Duỗi tay xa hơn để không cắt mặt');
    }
  });

  it('mặt không quá to: hai mắt cách từ ngưỡng bề ngang khung → duỗi tay xa hơn', () => {
    const big = face(0.5, 0.45, GUIDE.selfieEyes + 0.03);
    const c = byId(measure(SELFIE, big, 0, true, undefined, false, -20), 'selfieSize');
    expect(c.ok).toBe(false);
    expect(c.error).toBeCloseTo(0.03);
    expect(text(c, true)).toBe('Duỗi tay xa hơn để mặt không méo');
    const fine = face(0.5, 0.45, GUIDE.selfieEyes - 0.02);
    expect(byId(measure(SELFIE, fine, 0, true, undefined, false, -20), 'selfieSize').ok).toBe(true);
  });

  it('mặt không quá to: đo theo bề ngang cảm biến, mọi tỉ lệ khung cùng một khoảng cách', () => {
    // Cùng một mặt (khoảng hai mắt `span` bề ngang cảm biến 3:4) trên ba khung: 9:16 giữ 3/4 bề
    // ngang cảm biến (mắt cách xa hơn theo khung), 1:1 giữ cả bề ngang (bớt chiều cao).
    const on = (aspect: number, span: number) => {
      const keep = Math.min(1, aspect / (3 / 4));
      const f = face(0.5, 0.45, span / keep);
      return byId(measure(SELFIE, { ...f, aspect }, 0, true, undefined, false, -20), 'selfieSize');
    };
    for (const aspect of [3 / 4, 9 / 16, 1]) {
      expect(on(aspect, GUIDE.selfieEyes - 0.02).ok).toBe(true);
      const big = on(aspect, GUIDE.selfieEyes + 0.03);
      expect(big.ok).toBe(false);
      expect(big.error).toBeCloseTo(0.03);
    }
    // 9:16: theo khung thì mặt này đã quá to (0,12 / 0,75 = 0,16 bề ngang khung), giờ đạt.
    expect(on(9 / 16, 0.12).ok).toBe(true);
  });

  it('không thấy rõ hai mắt: không tìm thấy người', () => {
    expect(measure(SELFIE, { ...ok, eye: null }, 0, true).kind).toBe('noPerson');
    // Mắt chỉ có từ bộ dò mặt (khung xương không thấy mắt): không đo được mặt.
    const noEyes = { ...ok, joints: joints({ [J.nose]: [0.5, 0.47] }) };
    expect(measure(SELFIE, noEyes, 0, true).kind).toBe('noPerson');
    let s = step(initialGuide(), measure(SELFIE, ok, 0, true, undefined, false, -20), 0).state;
    s = runTurns(s, () => measure(SELFIE, noEyes, 0, true), 2, 1000);
    expect(s.current?.id).toBe('person');
  });

  it('ảnh không soi gương: lật kết quả, đo như khung ngắm', () => {
    const f = face(0.2, 0.42, 0.1);
    const flipped = flipX(f);
    const a = byId(measure(SELFIE, f, 0, true, undefined, false, -20), 'selfieFace');
    const b = byId(measure(SELFIE, flipped, 0, true, undefined, false, -20), 'selfieFace');
    expect(b.error).toBeCloseTo(a.error);
    expect(flipped.eye!.x).toBeCloseTo(0.8);
  });

  it('nhận xét sau khi chụp: dòng mặt bị cắt cùng luật với bước không cắt mặt', () => {
    for (const f of [ok, face(0.5, 0.15, 0.1), face(0.05, 0.42, 0.1)]) {
      const live = byId(measure(SELFIE, f, 0, true, undefined, false, -20), 'selfieFace');
      const notes = reviewPhoto('selfie', f).notes.map((n) => n.id);
      expect(notes.includes('faceCut')).toBe(!live.ok);
    }
    expect(t.review.notes.faceCut).toBe('Mép ảnh cắt mặt, duỗi tay xa hơn để lấy cả mặt');
  });

  it('đạt hết: viên "Đạt Selfie"', () => {
    const s = runTurns(
      initialGuide(),
      () => measure(SELFIE, ok, 0, true, undefined, false, -20),
      3,
    );
    expect(s.status).toBe('reached');
    expect(t.composition.guide.reached(t.composition.names.selfie)).toBe('Đạt Selfie');
  });
});

describe('guideTilt: góc nghiêng và góc ngửa lúc chụp lặng', () => {
  // Android: vector hướng lên; máy dựng thẳng y = g. Đỉnh máy ngả về phía người cầm a độ: camera
  // sau ngửa lên a, camera trước nhìn xuống a. iOS: vector ngược dấu.
  const tilt = (a: number, ios: boolean) => {
    const v = [0, G * Math.cos(rad(a)), -G * Math.sin(rad(a))];
    return ios ? v.map((x) => -x) : v;
  };

  it.each([
    ['Android', false, 'sau', false, 20],
    ['Android', false, 'trước', true, -20],
    ['iOS', true, 'sau', false, 20],
    ['iOS', true, 'trước', true, -20],
  ])('%s, camera %s: ngả 20° → góc ngửa %d, máy thẳng', (_p, ios, _c, front, pitch) => {
    const [x, y, z] = tilt(20, ios as boolean);
    const r = guideTilt(x!, y!, z!, ios as boolean, 0, front as boolean);
    expect(r.pitch).toBeCloseTo(pitch as number);
    expect(r.roll).toBeCloseTo(0);
  });

  it('đỉnh máy nghiêng sang phải 5°: góc nghiêng 5, góc ngửa gần 0', () => {
    // Android: đỉnh máy nghiêng sang phải → trọng lực (hướng lên) lệch sang trái màn hình.
    const r = guideTilt(-G * Math.sin(rad(5)), G * Math.cos(rad(5)), 0, false, 0, false);
    expect(r.roll).toBeCloseTo(5);
    expect(r.pitch).toBeCloseTo(0);
  });
});

describe('sensorHint: sai camera, chỉ còn câu máy nghiêng khi đã có bộ tách người', () => {
  it('Góc thấp trên camera trước: nhắc đổi sang camera sau', () => {
    expect(sensorHint('low', 0, 20, true, null)).toBe('lowBack');
    expect(sensorHint('low', 10, 20, true, null)).toBe('lowBack');
    expect(t.composition.hints.lowBack).toBe('Đổi sang camera sau để chụp góc thấp');
  });

  it('angles false: không còn câu góc máy, không ra "Đạt" lần hai; máy nghiêng vẫn nhắc', () => {
    expect(sensorHint('low', 0, 20, false, null, false)).toBeNull();
    expect(sensorHint('low', 0, 0, false, null, false)).toBeNull();
    expect(sensorHint('selfie', 0, -20, true, null, false)).toBeNull();
    expect(sensorHint('low', 5, 20, false, null, false)).toBe('level');
    // Sai camera vẫn nhắc.
    expect(sensorHint('selfie', 0, -20, false, null, false)).toBe('selfieFront');
  });
});

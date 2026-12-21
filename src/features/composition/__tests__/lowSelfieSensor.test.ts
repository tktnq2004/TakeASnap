import { J, type Joint, type PhotoFeatures } from 'composition-critic';

import { type Check, type Measure, measure } from '../guidance';
import { cameraPitchDeg, guideTilt, SENSOR, sensorHint } from '../sensor';

const G = 9.81;
const rad = (d: number) => (d * Math.PI) / 180;

/**
 * Trọng lực khi đỉnh máy ngả về phía người cầm `a` độ (camera sau ngửa lên `a`), đỉnh máy nghiêng
 * sang phải `r` độ. Android: vector hướng lên; iOS: ngược dấu (quy ước `level.ts`).
 */
function gravity(a: number, r: number, ios: boolean): [number, number, number] {
  const inPlane = G * Math.cos(rad(a));
  const v: [number, number, number] = [
    -inPlane * Math.sin(rad(r)),
    inPlane * Math.cos(rad(r)),
    -G * Math.sin(rad(a)),
  ];
  return ios ? [-v[0], -v[1], -v[2]] : v;
}

function person(): PhotoFeatures {
  const set: Record<number, [number, number]> = {
    [J.eyeL]: [0.45, 0.4],
    [J.eyeR]: [0.55, 0.4],
    [J.nose]: [0.5, 0.45],
    [J.ankleL]: [0.47, 0.88],
    [J.ankleR]: [0.53, 0.88],
    [J.kneeL]: [0.47, 0.7],
    [J.kneeR]: [0.53, 0.7],
    [J.shoulderL]: [0.4, 0.55],
    [J.shoulderR]: [0.6, 0.55],
  };
  const joints: Joint[] = Array.from({ length: 33 }, (_, i) => {
    const p = set[i];
    return p ? { x: p[0], y: p[1], v: 0.95 } : { x: 0, y: 0, v: 0 };
  });
  return {
    aspect: 3 / 4,
    people: [{ box: [0.3, 0.2, 0.7, 0.9], area: 0.28 }],
    main: 0,
    eye: { x: 0.5, y: 0.4 },
    joints,
    facing: null,
    heads: [],
  };
}

const pitchCheck = (m: Measure, id: Check['id']) =>
  m.kind === 'checks' ? m.checks.find((c) => c.id === id) : undefined;

describe('QA: hướng dẫn liên tục dùng cùng dấu góc ngửa với viên cảm biến (phiếu 3.6–3.12)', () => {
  const combos = [
    ['Android', false, 'sau', false],
    ['Android', false, 'trước', true],
    ['iOS', true, 'sau', false],
    ['iOS', true, 'trước', true],
  ] as const;

  it.each(combos)('%s, camera %s: guideTilt.pitch trùng cameraPitchDeg', (_p, ios, _c, front) => {
    for (let a = -80; a <= 80; a += 5) {
      for (const r of [-2, 0, 2]) {
        const [x, y, z] = gravity(a, r, ios);
        expect(guideTilt(x, y, z, ios, 0, front).pitch).toBeCloseTo(
          cameraPitchDeg(x, y, z, ios, front),
          9,
        );
      }
    }
  });

  it.each(combos)(
    '%s, camera %s: bước góc máy nói cùng chiều với viên cảm biến đã thử trên máy',
    (_p, ios, _c, front) => {
      const f = person();
      const tech = front ? 'selfie' : 'low';
      // Viên → thao tác tương ứng của bước góc máy (cùng chiều tay người cầm).
      const same: Record<string, string | null> = front
        ? { selfieUp: 'raiseDown', selfieDown: 'lower', selfieOk: null }
        : { lowDown: 'lowUp', lowTooUp: 'pitchLess', lowOk: null };
      for (let a = -80; a <= 80; a += 1) {
        const [x, y, z] = gravity(a, 0, ios);
        const hint = sensorHint(tech, 0, cameraPitchDeg(x, y, z, ios, front), front, null);
        const tilt = guideTilt(x, y, z, ios, 0, front);
        const m = measure({ main: tech }, f, tilt.roll, front, undefined, false, tilt.pitch);
        const c = pitchCheck(m, front ? 'selfiePitch' : 'lowPitch');
        if (!c) throw new Error(`no pitch check at ${a}`);
        expect([a, c.ok ? null : c.action]).toEqual([a, same[hint!]]);
      }
    },
  );

  it('máy dựng thẳng, camera sau: chưa ngửa → "Hạ máy ngang hông" (như phiếu 3.6)', () => {
    for (const ios of [false, true]) {
      const [x, y, z] = gravity(0, 0, ios);
      const t = guideTilt(x, y, z, ios, 0, false);
      expect(t.pitch).toBeCloseTo(0);
      const c = pitchCheck(
        measure({ main: 'low' }, person(), t.roll, false, undefined, false, t.pitch),
        'lowPitch',
      )!;
      expect(c.action).toBe('lowUp');
    }
  });

  it('camera trước, đỉnh máy ngả về phía mặt 20° (máy trên mắt chúc xuống): bước góc máy đạt', () => {
    for (const ios of [false, true]) {
      const [x, y, z] = gravity(20, 0, ios);
      const t = guideTilt(x, y, z, ios, 0, true);
      expect(t.pitch).toBeLessThan(SENSOR.selfieMax);
      expect(t.pitch).toBeGreaterThan(SENSOR.selfieMin);
    }
  });
});

describe('QA: thay đổi chung không làm đổi các bố cục khác', () => {
  const f = person();
  it.each(['thirds', 'fill', 'group'] as const)(
    '%s: không có bước máy thẳng / góc máy, không có `hold`, góc ngửa không ảnh hưởng',
    (main) => {
      const a = measure({ main }, f, 8, false, 0.67, false, 0);
      const b = measure({ main }, f, 8, false, 0.67, false, 60);
      expect(b).toEqual(a);
      if (a.kind === 'checks') {
        expect(a.checks.map((c) => c.id)).not.toContain('level');
        expect(a.checks.every((c) => c.hold === undefined)).toBe(true);
      }
    },
  );
  it('center: bước máy thẳng vẫn đầu tiên, góc ngửa không ảnh hưởng', () => {
    const a = measure({ main: 'center' }, f, 8, false, undefined, false, 0);
    const b = measure({ main: 'center' }, f, 8, false, undefined, false, 60);
    expect(b).toEqual(a);
    expect(a.kind === 'checks' && a.checks[0]!.id).toBe('level');
    expect(a.kind === 'checks' && a.checks[0]!.hold).toBeUndefined();
  });
});

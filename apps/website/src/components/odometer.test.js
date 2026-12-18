import { expect, test } from 'vite-plus/test';
import { odometer } from './odometer';

// Read the wheel's progress and time at each stop in the CSS linear() curve.
function stops(flow) {
  return flow.spinTiming.easing
    .slice('linear('.length, -1)
    .split(',')
    .map((stop) => stop.split(' ').map(parseFloat));
}

test('100k to 144k advances the tens wheel only when the ones wheel rolls over', () => {
  const flow = {};
  odometer.onUpdate({ value: 144 }, { value: 100 }, flow);

  expect(odometer.getDelta(1, 1, { flow, pos: 2 })).toBe(0);
  expect(odometer.getDelta(4, 0, { flow, pos: 1 })).toBe(4);
  const tens = stops(flow);
  expect(odometer.getDelta(4, 0, { flow, pos: 0 })).toBe(44);
  const ones = stops(flow);

  expect(ones).toHaveLength(45);
  for (const [i, [progress, time]] of ones.entries()) {
    expect(progress * 44).toBeCloseTo(i);
    expect(tens[i]).toEqual([Math.floor(i / 10) / 4, time]);
  }
});

test('counts full revolutions independently for each counter', () => {
  const first = {};
  const second = {};
  odometer.onUpdate({ value: 150 }, { value: 100 }, first);
  odometer.onUpdate({ value: 152 }, { value: 149 }, second);
  expect(odometer.getDelta(0, 0, { flow: first, pos: 0 })).toBe(50);
  expect(odometer.getDelta(2, 9, { flow: second, pos: 0 })).toBe(3);
});

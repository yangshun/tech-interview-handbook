// Each NumberFlow instance has its own starting and ending counts.
const ranges = new WeakMap();

export const odometer = {
  onUpdate({ value: to }, { value: from }, flow) {
    ranges.set(flow, { from, to });
  },

  getDelta(_digit, _previousDigit, { flow, pos }) {
    const { from, to } = ranges.get(flow);
    const steps = Math.abs(to - from);
    // Fall back to NumberFlow's normal spin for unusually large jumps.
    if (steps > 1000) {
      return;
    }

    const place = 10 ** pos;
    const start = Math.floor(from / place);
    const delta = Math.floor(to / place) - start;
    if (delta === 0) {
      return 0;
    }

    // All wheels use the same ease-out timeline. Higher wheels hold their
    // position between carries, moving only during e.g. 109 → 110.
    const stops = Array.from({ length: steps + 1 }, (_, i) => {
      const count = from + i * Math.sign(to - from);
      const turns = Math.floor(count / place) - start;
      const time = 1 - Math.sqrt(1 - i / steps);
      return `${turns / delta} ${time * 100}%`;
    });

    // NumberFlow reads spinTiming immediately after getDelta for each digit.
    flow.spinTiming = { duration: 1500, easing: `linear(${stops.join(',')})` };
    return delta;
  },
};

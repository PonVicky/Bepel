/**
 * Topic 5: Shared easing curves & transition presets.
 * [0.22, 1, 0.36, 1] — crisp ease-out curve suited for brutalist entrances.
 */
export const CHAOS_EASE = [0.22, 1, 0.36, 1] as const;

export const CHAOS_TRANSITION = {
  duration: 0.8,
  ease: CHAOS_EASE,
} as const;

export const CHAOS_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

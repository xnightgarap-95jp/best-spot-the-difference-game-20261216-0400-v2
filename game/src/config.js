// Second Look — shared layout and rule constants.
// The whole game is drawn on one 1280x800 logical canvas. The twin pictures
// are deliberately huge: they fill almost the entire frame so the pair, the
// found markers and the remaining counter read at thumbnail size.

export const VIEW = { width: 1280, height: 800 };

export const PANEL = { width: 604, height: 656, top: 104 };
export const PANEL_LEFT_X = 20;
export const PANEL_RIGHT_X = 656;

export const RULES = {
  wrongClickSeconds: 5, // time penalty for clicking a non-difference
  hintCooldownSeconds: 18, // a used hint recharges after this long
  hintPulseSeconds: 2.4, // how long a hint ring stays on screen
  foundBasePoints: 100,
  streakBonusPoints: 25, // extra per consecutive find without a miss
  timeBonusPerSecond: 2,
  markerGrowSeconds: 0.35, // pop-in animation for a fresh marker
};

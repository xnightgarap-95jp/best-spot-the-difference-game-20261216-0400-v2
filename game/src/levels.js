// The five scenes of Second Look, in rising difficulty.
// Each difference is a named, deliberate change the scene painter makes on
// the right-hand picture only: a colour swap, a missing or extra object, a
// changed count, a moved hand. Coordinates are panel-local (604x656) and
// `radius` is both the fair click target and the size of the found ring.
// Differences are sized to be findable by studying the scene, never by
// squinting at single pixels, and later scenes hide more of them in
// busier, more similar surroundings.

export const LEVELS = [
  {
    id: 'harbour',
    name: 'Harbour Market at Dusk',
    tagline: 'Lanterns, sails and the evening catch',
    seconds: 180,
    hints: 3,
    differences: [
      { id: 'h-gull', x: 118, y: 86, radius: 34, note: 'a gull has flown off' },
      { id: 'h-lantern', x: 302, y: 170, radius: 32, note: 'one lantern burns teal' },
      { id: 'h-lighthouse', x: 542, y: 168, radius: 34, note: 'the lighthouse lamp is dark' },
      { id: 'h-sail', x: 172, y: 360, radius: 40, note: 'the sail stripe changed colour' },
      { id: 'h-bunting', x: 184, y: 424, radius: 30, note: 'one bunting flag changed colour' },
      { id: 'h-awning', x: 305, y: 462, radius: 42, note: 'the middle awning was re-dyed' },
      { id: 'h-fish', x: 92, y: 592, radius: 40, note: 'a fish slipped out of the crate' },
      { id: 'h-cat', x: 528, y: 586, radius: 38, note: 'the harbour cat changed coat' },
    ],
  },
  {
    id: 'clockmaker',
    name: "The Clockmaker's Bench",
    tagline: 'Every gear in its place — almost',
    seconds: 170,
    hints: 3,
    differences: [
      { id: 'c-shelf-clock', x: 140, y: 98, radius: 32, note: 'a shelf clock got a pink face' },
      { id: 'c-moon', x: 512, y: 110, radius: 34, note: 'the moon filled in' },
      { id: 'c-big-clock', x: 302, y: 150, radius: 46, note: 'the big clock tells another time' },
      { id: 'c-blueprint', x: 130, y: 294, radius: 38, note: 'a ring vanished from the blueprint' },
      { id: 'c-pendulum', x: 302, y: 282, radius: 34, note: 'the pendulum bob turned silver' },
      { id: 'c-lamp', x: 114, y: 398, radius: 38, note: 'the bench lamp shade changed colour' },
      { id: 'c-jar', x: 466, y: 442, radius: 34, note: 'a jar lost its lid' },
      { id: 'c-tool', x: 390, y: 390, radius: 32, note: 'a screwdriver handle changed colour' },
      { id: 'c-gear', x: 202, y: 606, radius: 36, note: 'an extra gear joined the pile' },
    ],
  },
  {
    id: 'garden',
    name: 'Rooftop Garden',
    tagline: 'Tomatoes, bees and laundry overhead',
    seconds: 165,
    hints: 3,
    differences: [
      { id: 'g-tower', x: 94, y: 164, radius: 36, note: 'the water-tower window went dark' },
      { id: 'g-light', x: 165, y: 116, radius: 30, note: 'one string bulb glows violet' },
      { id: 'g-shirt', x: 330, y: 176, radius: 38, note: 'a shirt on the line turned striped' },
      { id: 'g-bird', x: 498, y: 248, radius: 34, note: 'the bird left the birdhouse' },
      { id: 'g-tomato', x: 92, y: 362, radius: 32, note: 'a tomato is still green' },
      { id: 'g-sunflower', x: 546, y: 416, radius: 38, note: 'a sunflower lost its dark heart' },
      { id: 'g-butterfly', x: 368, y: 468, radius: 32, note: 'the butterfly changed wings' },
      { id: 'g-bee', x: 432, y: 522, radius: 30, note: 'a bee is missing from the hive' },
      { id: 'g-pot', x: 252, y: 604, radius: 38, note: 'a plant pot was painted blue' },
      { id: 'g-can', x: 118, y: 618, radius: 38, note: 'the watering can changed colour' },
    ],
  },
  {
    id: 'platform',
    name: 'The Night Platform',
    tagline: 'Last train, lost luggage, one cat',
    seconds: 160,
    hints: 3,
    differences: [
      { id: 't-clock', x: 302, y: 118, radius: 42, note: 'the station clock jumped ahead' },
      { id: 't-signal', x: 562, y: 186, radius: 30, note: 'the signal turned green' },
      { id: 't-sign', x: 168, y: 215, radius: 42, note: 'the platform number changed' },
      { id: 't-lamp', x: 538, y: 268, radius: 34, note: 'a platform lamp went out' },
      { id: 't-passenger', x: 424, y: 332, radius: 36, note: 'a passenger left their seat' },
      { id: 't-poster', x: 64, y: 368, radius: 36, note: 'the poster sun became a moon' },
      { id: 't-door', x: 373, y: 360, radius: 40, note: 'a train door slid open' },
      { id: 't-cat', x: 250, y: 516, radius: 36, note: 'the bench cat lost its scarf' },
      { id: 't-suitcase', x: 140, y: 586, radius: 40, note: 'a suitcase changed colour' },
      { id: 't-umbrella', x: 472, y: 562, radius: 36, note: 'the umbrella changed colour' },
      { id: 't-pigeon', x: 308, y: 602, radius: 32, note: 'a pigeon wandered off' },
    ],
  },
  {
    id: 'bakery',
    name: 'The Bakery Window',
    tagline: 'Warm bread and twelve small betrayals',
    seconds: 150,
    hints: 2,
    differences: [
      { id: 'b-lamp', x: 302, y: 92, radius: 34, note: 'the middle lamp glows rose' },
      { id: 'b-clock', x: 516, y: 118, radius: 32, note: 'the bakery clock is fast' },
      { id: 'b-menu', x: 168, y: 168, radius: 40, note: 'a star vanished from the menu' },
      { id: 'b-pretzel', x: 470, y: 216, radius: 36, note: 'the pretzel sign changed colour' },
      { id: 'b-loaves', x: 322, y: 298, radius: 42, note: 'a loaf left the shelf' },
      { id: 'b-jar', x: 402, y: 276, radius: 34, note: 'the candy jar changed flavour' },
      { id: 'b-plant', x: 84, y: 292, radius: 34, note: 'the plant flowered pink' },
      { id: 'b-cat', x: 538, y: 400, radius: 36, note: 'the window cat lost its bow' },
      { id: 'b-croissant', x: 220, y: 478, radius: 40, note: 'a croissant was taken' },
      { id: 'b-cake', x: 330, y: 430, radius: 40, note: 'the cake lost its cherry' },
      { id: 'b-muffin', x: 472, y: 466, radius: 36, note: 'a muffin changed its topping' },
      { id: 'b-cup', x: 250, y: 578, radius: 34, note: 'a cup changed colour' },
    ],
  },
];

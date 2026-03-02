// Stranger Things Theme (Visualizer Safe Mode)
// 84 BPM

stack(
  // LAYER 1: The Iconic Arpeggio (Neon Red)
  note("c2 e2 g2 b2 c3 b2 g2 e2")
    .s("sawtooth")
    .lpf(sine.range(400, 3000).slow(16)) // The "opening up" filter
    .resonance(10)
    .attack(0.01).decay(0.2).sustain(0.1).release(0.5)
    .delay(0.5).delaytime("t8").delayfeedback(0.6)
    .room(1.5).size(0.8)
    .fast(2)
    .color("#901209ff"), // <--- NEON RED

  // LAYER 2: The Heartbeat Bass 
  s("bd ~").slow(2)
    .lpf(200)
    .shape(0.5)
    .gain(0.8)
    .color("#857a7aff"), // <--- DARK RED

  // LAYER 3: 
  n(irand(7).scale("C:major").add(24))
    .s("sawtooth")
    .attack(2)      // Slow fade in
    .sustain(1)
    .release(4)     // Slow fade out
    .lpf(1000)
    .pan(sine.slow(0.2))
    .gain(0.4)
    .slow(1)
    .color("#ffffffff") // <--- PALE PINK

).cps(84/60/4).pianoroll()
// UI dictionary (English). vi.js mirrors every key.
export default {
  code: 'en',
  name: 'English',
  meta: { description: "An interactive 3D Rubik's cube, a step-by-step beginner guide that reads your cube after every move, and the story of the cube." },
  a11y: {
    sections: 'Sections',
    language: 'Switch language',
    cube: "3D Rubik's cube",
    miniCube: 'Mini cube for trying moves',
    steps: 'Steps',
    guideCube: 'Cube that follows the guide',
  },
  nav: { studio: 'Studio', basics: 'Basics', guide: 'Solve', history: 'Story' },
  hero: {
    eyebrow: 'Interactive guide',
    title1: 'Solve the cube',
    title2: 'with your own hands.',
    sub: 'Turn a real 3D cube, follow a guide that reads your cube after every move, and find help for every moment you get stuck.',
    scramble: 'Scramble',
    solve: 'Solve it for me',
    reset: 'Reset',
    undo: 'Undo',
  },
  studio: {
    title: 'Studio',
    keyboard: { title: 'Keyboard', text: 'Type R, L, U, D, F or B to turn that face clockwise, M, E or S for the middle slices. Hold Shift to turn the other way, and press Backspace to undo.' },
    drag: { title: 'Drag to look', text: 'Drag the empty space around the cube to turn it and peek at every face.' },
    turn: { title: 'Drag a sticker to turn', text: 'Press on a sticker and drag toward a neighbour to turn that layer once. On a phone, use the move buttons below.' },
    slice: { title: 'Middle slice', text: 'Drag a sticker from the middle row or column of a face to turn the slice between two faces (M, E, S).' },
    stageHint: 'Drag a sticker to turn · drag the background to look',
    autoRotate: 'Auto-spin',
    open: 'Open the simulator',
    home: 'Back to the guide',
    pad: { title: 'Move buttons', hint: 'Pick a direction, then tap a face.', cw: 'Clockwise', ccw: 'Counter-clockwise', half: 'Half turn' },
    coach: 'Coach',
    status: {
      solved: 'Solved. Nice one.',
      scrambled: 'Scrambled. Your turn.',
      idle: 'Ready when you are.',
      busy: 'Solving…',
    },
    moveCount: '{n} move{s}',
  },
  basics: {
    title: 'The basics',
    intro: 'Six faces, six centres that fix the colours, and a short alphabet of turns. That is the whole cube.',
    partsTitle: 'Three kinds of piece',
    parts: [
      { name: 'Centre', text: 'One sticker. Face turns never move it, so it names the face: the white centre is always opposite the yellow one.' },
      { name: 'Edge', text: 'Two stickers, twelve in total. An edge belongs between two centres.' },
      { name: 'Corner', text: 'Three stickers, eight in total. A corner sits between three centres.' },
    ],
    colorsTitle: 'The six faces',
    colorsIntro: 'Hold the cube the same way every time: white on the bottom, green in front, yellow on top. Then orange is on the right, red on the left and blue at the back.',
    colors: [
      { name: 'White', face: 'D', full: 'Down' },
      { name: 'Yellow', face: 'U', full: 'Up' },
      { name: 'Green', face: 'F', full: 'Front' },
      { name: 'Blue', face: 'B', full: 'Back' },
      { name: 'Red', face: 'L', full: 'Left' },
      { name: 'Orange', face: 'R', full: 'Right' },
    ],
    notationTitle: 'The language of moves',
    notationIntro: 'A letter is a face. Turn it clockwise as if you were looking straight at that face. An apostrophe means turn it the other way, and a 2 means turn it twice.',
    notation: [
      { code: 'R', text: 'Right face, a quarter turn clockwise.' },
      { code: "R'", text: 'Right face, a quarter turn counter-clockwise.' },
      { code: 'R2', text: 'Right face, half a turn. The direction does not matter.' },
      { code: 'U', text: 'Up face. Used to line a piece up before you turn.' },
      { code: 'F', text: 'Front face, the one facing you.' },
      { code: 'L', text: 'Left face.' },
      { code: 'D', text: 'Down face.' },
      { code: 'B', text: 'Back face.' },
    ],
    tryTitle: 'Tap a move to see it',
    factsTitle: 'Why it is hard',
    facts: [
      { value: '43 quintillion', label: 'Possible positions. Only one of them is solved.' },
      { value: '20', label: 'Turns are always enough, from any position.' },
      { value: '7', label: 'Steps in the beginner method.' },
      { value: '6', label: 'Minutes to learn your first algorithm.' },
    ],
  },
  guide: {
    title: 'Step by step',
    intro: 'Scramble the cube, then follow the steps. The guide looks at your cube after every turn and tells you which move comes next.',
    stepLabel: 'Step {n} of {total}',
    goal: 'Goal',
    algorithm: 'Algorithm',
    tipsTitle: 'Stuck? Here is what usually went wrong',
    showMe: 'Show me the next move',
    playStep: 'Play this step for me',
    next: 'Next step',
    solvedTitle: 'You solved it!',
    solvedText: 'Every face is one colour. Scramble again and try without the guide.',
    scramble: 'Scramble',
    reset: 'Reset',
    steps: {
      cross: {
        title: 'The white cross',
        goal: 'Four white edge stickers sit around the white centre on the bottom face, and the sticker next to each one matches the centre it touches.',
        body:
          '<p>The white cross is four edges, not four stickers. Each white edge has a second colour, and that colour must sit against the centre of the same colour. A white-green edge belongs between the white centre and the green centre.</p>' +
          '<p><strong>How to do it:</strong> find a white edge. An edge in the top layer with white facing up is the easy case: turn the top face until the edge sits above the centre that matches its other colour, then turn that side face twice. The edge drops into the bottom layer with white facing down.</p>' +
          '<p>An edge with white on the side needs a turn or two first, so that white points up. An edge stuck in the middle layer lifts out with one side turn. There is no fixed algorithm here: take one edge at a time, and let "Show me the next move" give you the turns one at a time if you are unsure.</p>',
        alg: 'Free play — no fixed algorithm: each white edge has its own shortest way home.',
        tips: [
          'If an edge is in the top layer with white facing up → that is the easy case. Turn the top face until it sits above the centre of its other colour, then turn that side face twice.',
          'If an edge is in the top layer with white on the side → it needs a turn or two before white points up. Press "Show me the next move" and follow it one move at a time.',
          'If a white edge is in the middle layer → turn the face that shows its other colour, once. The edge lifts into the top layer, where you can line it up.',
          'If a white edge is in the bottom layer with white on the side → it is flipped. Turn that side face twice to lift it up to the top layer, then place it again.',
          'If the cross looks done but the side colours are mixed → turn the bottom face. When every side sticker matches the centre next to it, the cross is really finished.',
          'If you keep losing edges you already placed → you are turning a side face under a finished edge in the bottom layer. Turn the bottom face to move that edge out of the way, turn the side face, then turn the bottom face back.',
          'If you turned the whole cube to reach an edge → put it back: white on the bottom, green in front, yellow on top. Turn the faces instead of the cube, or the guide loses track of where you are.',
        ],
      },
      corners: {
        title: 'The white corners',
        goal: 'The whole bottom face is white, and the bottom row of every side face matches its centre.',
        body:
          '<p>Each corner has three stickers. A white corner belongs in the bottom layer, between the two centres that match its other two colours. The white-green-red corner, for example, sits where the white, green and red centres meet.</p>' +
          "<p><strong>How to do it:</strong> find a white corner in the top layer and turn only the top face until it sits directly above its home slot. Then use the short insert for the way its white sticker points. At the front-right slot: white on top → <code>R F R' F' U' R'</code>; white on the right → <code>F R' F' R</code>; white on the front → <code>U R U' R'</code>. One insert drops the corner home with white facing down.</p>" +
          "<p>For another bottom slot, use the same sequence rotated to that slot's side faces. If a white corner is in the bottom layer but twisted or in the wrong slot, lift it out with three turns: turn its side face, turn <code>U</code>, then turn that side face back (at bottom-front-right that is <code>R U R'</code>). It comes up to the top layer with the cross intact, ready to be lined up and inserted normally.</p>",
        alg: "R F R' F' U' R' (white on top), F R' F' R (white on right) or U R U' R' (white on front) — one insert for a corner above its home slot, rotated to the slot's side faces for other corners. Lift a wrong bottom corner with its side face, U, side face back, e.g. R U R'.",
        tips: [
          'If the corner will not drop in → check that it sits directly above its own home slot. Line it up with turns of the top face, not by turning the cube.',
          'If the corner still sticks out after an insert → check where its white sticker pointed before you started and use the matching sequence. White on top, right and front each have their own insert.',
          "If a corner in the top layer has white on the side → that is normal. Keep it above its home and use the sequence for the face its white sticker is on.",
          "If a white corner is in the bottom layer but twisted or in the wrong slot → lift it out with three turns: its side face, U, then that side face back (R U R' at bottom-front-right). The cross stays intact.",
          'If the white face looks finished but a side sticker in the bottom row is wrong → two corners are swapped. Lift one out, solve the other, then come back to it. The step is done only when the bottom row of every side matches too.',
          'If you turned the cube to bring a corner to the front → reset your grip: white on the bottom, green in front, yellow on top. The insert sequences are written for that grip.',
          'If an insert does not put the corner home → you are working on the wrong corner or the wrong white-sticker case. Check both before trying again.',
        ],
      },
      middle: {
        title: 'The middle layer',
        goal: 'Two layers are solved: the white face on the bottom and the bottom two rows of every side face.',
        body:
          '<p>The middle layer has four edges, and none of them has a white or a yellow sticker. Find one of them in the top layer. Turn the top face until its side sticker matches the centre below it, so the edge and the centre make a small upright T.</p>' +
          '<p>The sticker on the yellow face tells you where the edge goes: to the left or to the right of the T.</p>' +
          "<ol><li>If the edge goes to the right, do <code>U R U' R' U' F' U F</code>.</li><li>If the edge goes to the left, do <code>U' L' U L U F U' F'</code>.</li></ol>" +
          '<p>Keep going until all four edges are in place. If the home slot still holds another piece, insert anyway: the right edge drops in and the old piece pops out to the top. If no middle edge is in the top layer, do the matching insert aimed at a stuck slot once to pop its piece out. The corners are never touched in this step.</p>',
        alg: "U R U' R' U' F' U F — when the edge goes to the right. When it goes to the left: U' L' U L U F U' F'.",
        tips: [
          'If an edge is in the middle layer but wrong or flipped → do the matching insert aimed at that slot once to pop it out to the top layer, then place it properly. The next-move button picks the right turn for the slot.',
          'If you cannot find an edge without white or yellow stickers in the top layer → all four are already in the middle layer. One of them is in the wrong slot: pop it out with the matching insert, then start again with it.',
          'If the edge went in on the wrong side → you picked left or right too early. Look at the sticker on the yellow face: it shows the centre the edge must sit against. Pop the edge out and use the other algorithm.',
          'If the white face came apart → a side turn went the wrong way. Use Undo and go slowly, one letter at a time.',
          'If the side sticker will not match any centre → turn only the top face. Turning a side face here breaks the layers you have already solved.',
          'If the cube has drifted round in your hands → reset your grip: white on the bottom, green in front, yellow on top. The algorithms only work from that angle.',
          'If the same edge keeps coming back → it is going into the wrong slot or the wrong way round. Check both of its colours against the two centres it should sit between.',
        ],
      },
      ollEdges: {
        title: 'The yellow cross',
        goal: 'The yellow face shows a cross: all four edge stickers on it are yellow. The side stickers do not matter yet.',
        body:
          '<p>Nothing gets solved in this step. Things get flipped. Look only at the yellow stickers on the edges of the yellow face. They make one of four shapes: a dot (no yellow edges), an L (two side by side), a line or a cross.</p>' +
          "<p>Two six-turn sequences do the flipping: <code>F R U R' U' F'</code> and its reverse <code>F U R U' R' F'</code>. Turn only the yellow face to line the shape up for the sequence — the next-move button shows the exact setup. Some L and line shapes go straight to the cross with the reverse form, and the dot takes two rounds.</p>" +
          '<p>Check the shape, set it with the yellow face, do the sequence, and check again. The guide picks the shorter form and stops as soon as the cross appears — at most two rounds.</p>',
        alg: "F R U R' U' F', or its reverse F U R U' R' F' — with yellow-face setup turns. Most shapes need one round; the dot needs two.",
        tips: [
          'If you did the sequence and the shape did not change → it was in the wrong position for that form before you started. Turn the yellow face to line it up, or let the next-move button pick the form and setup.',
          'If you are not sure which shape you see → count the yellow edge stickers. None is a dot, two side by side is an L, two opposite each other is a line, four is the cross.',
          "If the white face came apart → a front turn went the wrong way. F is clockwise as you look at the front face, and the last move F' is the reverse. Undo and go one letter at a time.",
          'If the side colours of the cross edges are mixed → that is correct for now. Nothing on the sides matters until the last step.',
          'If you have done two rounds with no cross → check your moves. Each form has six turns and starts and ends with a front turn; the guide never needs more than two rounds.',
          'If you tilted the cube to check the yellow stickers → set it back down before you continue: white on the bottom, green in front, yellow on top. The sequences only work from that angle.',
          'If the shape changes but never reaches the cross → the shape was not set up before a round. Set the shape before every round, not only before the first.',
        ],
      },
      ollCorners: {
        title: 'Turn the yellow corners up',
        goal: 'All four yellow corner stickers face up, so the whole yellow face is yellow. The corners may not be in the right place yet.',
        body:
          '<p>Look only at the four corners of the yellow face and count how many yellow stickers face up. There can be none, one or two; three is impossible. The corners do not need to be in the right place yet.</p>' +
          "<p>Each shape has its own sequence, and the guide picks the right one for you. The first two are the ones you will use most: <code>R U R' U R U2 R'</code> (one yellow sticker facing up, pointing toward you) and <code>R U2 R' U' R U' R'</code> (one facing up, pointing away). Both have seven turns.</p>" +
          "<p>Sometimes the shape must be turned first. The guide shows that turn, which is always a turn of the yellow face only. Then do the sequence. When the last turn is done, all four yellow stickers face up.</p>",
        alg: "One up: R U R' U R U2 R' or R U2 R' U' R U' R'. Two up: R' F R B' R' F' R B or R2 D' R U2 R' D R U2 R. None up: R U2 R2 U' R2 U' R2 U2 R or R U R' U R U' R' U R U2 R'. Each needs a yellow-face setup turn at most.",
        tips: [
          'If you cannot tell which shape you see → count the yellow stickers facing up on the four corners. The guide reads the cube itself, so you can simply follow the moves it shows.',
          'If the corners moved to other places after the sequence → that is expected. This step only turns the yellow stickers up. The corners are put in place in the next step.',
          'If no yellow sticker turned up → the yellow face was not lined up first, or the sequence belongs to another shape. Undo, then follow the guide one move at a time.',
          'If the yellow cross or the white face came apart → a turn went the wrong way. R is clockwise as you look at the right face. Undo and try again.',
          'If all four corners already face up but the corners are mixed up → this step is done. Move on to the next step; the yellow face stays finished from here on.',
          'If you tilted the cube to see the yellow face → set it back: white on the bottom, green in front, yellow on top. The sequences only work from that grip.',
          'If you do not want to learn six sequences → you only need the first two. Any shape can be solved by repeating them, and the guide still shows every move.',
        ],
      },
      pllCorners: {
        title: 'Put the yellow corners in place',
        goal: 'Every yellow corner sits between its two matching centres, and the yellow face is still finished.',
        body:
          '<p>A corner is in the right place when its two side colours match the two centres beside it. The yellow stickers already face up and stay that way in this step.</p>' +
          "<p>Turn the yellow face until at least one corner is in the right place. Put a placed corner at the front-right, then cycle the other three with <code>R' F R' B2 R F' R' B2 R2</code>. Its reverse, <code>R2 B2 R F R' B2 R F' R</code>, cycles them the other way; use whichever direction moves them toward their homes. If no corner is in the right place yet, do one cycle, then look again.</p>" +
          '<p>After each cycle, turn only the yellow face to put a placed corner at the front-right again before the next round. Two rounds are enough. The next-move button picks the yellow-face turns and the cycle direction for you.</p>',
        alg: "R' F R' B2 R F' R' B2 R2 — keeps the front-right corner and cycles the other three. Reverse: R2 B2 R F R' B2 R F' R. Two rounds with yellow-face turns are enough.",
        tips: [
          'If every corner is between the right centres → this step is done. Look at the two side colours of each corner; the yellow sticker already faces up.',
          'If no corner is in the right place → do one corner cycle from any position and look again; at least one corner is placed now. Line it up at the front-right and continue.',
          'If only one corner is in the right place → that is normal. Make sure that corner is at the front-right before each cycle; the next-move button chooses the setup and direction.',
          'If you turned the whole cube to bring a corner to the front-right → turn the yellow face instead. The white face stays on the bottom and green stays in front.',
          'If a yellow sticker no longer faces up → a turn of the cycle went the wrong way. Undo back to the start of this step; the cycle never turns a corner.',
          'If B2 feels strange → turn the back face twice, either way round. B is the face away from you, and a double turn is the same in both directions.',
          'If the corners keep moving but never land → check that the corner at the front-right really was in the right place before the cycle. If it was not, the cycle moves the wrong three.',
        ],
      },
      pllEdges: {
        title: 'Line up the yellow edges',
        goal: 'The cube is solved: every face is a single colour.',
        body:
          '<p>Three yellow edges are out of line, or all four. Turn the yellow face until at least one edge sits between the two centres that match its colours. Usually one edge is right already.</p>' +
          "<p>Put that solved edge at the back and cycle the other three with <code>R U' R U R U R U' R' U' R2</code>. The reverse sequence <code>R2 U R U R' U' R' U' R' U R'</code> cycles them the other way. Check the cube: if it is not solved yet, line up an edge at the back again and use the form that fits — at most two rounds.</p>" +
          '<p>If all four edges are wrong, do one cycle from any position and look again; often one edge becomes right. Then put it at the back and continue. The guide also turns the yellow face at the end to line the corners back up.</p>' +
          "<p>One shape has a shortcut. When two opposite pairs of edges each have to trade places, the guide uses <code>R2 U2 R U2 R2 U2 R2 U2 R U2 R2</code> once, after turning the yellow face to line the pairs up.</p>",
        alg: "R U' R U R U R U' R' U' R2 — keeps the back edge and moves the other three. Reverse: R2 U R U R' U' R' U' R' U R'. Opposite pairs swap with R2 U2 R U2 R2 U2 R2 U2 R U2 R2. With yellow-face turns, at most two rounds.",
        tips: [
          'If the sequence did not solve the cube → one edge is still out of place. Turn the yellow face to find an edge that is right, put it at the back, and use the form that moves the remaining three the right way.',
          'If you cannot find an edge that is right → do one cycle from any position, then look again. Often one edge will be right now.',
          'If you held a correct edge at the front or the side → the cycle moves the wrong three edges. The correct edge has to be at the back.',
          'If the white face came apart → a right turn went the wrong way, or you missed the final R2 (or opening R2 of the reverse form). Undo and count: eleven turns in total, and one end is a half turn.',
          'If the cube is solved except that the yellow face is turned → just turn the yellow face to line it up. You did it.',
          'If you spun the cube to put the edge at the back → turn the yellow face instead. The white face stays on the bottom and green stays in front.',
          'If the guide shows a sequence full of double turns → it is the shortcut for two opposite pairs. Every turn but two is a half turn, so the direction does not matter for those.',
          'If two rounds did not solve it → check that the edge at the back matched both of its centres before each round. A nearly-right edge looks right from one side only.',
        ],
      },
    },
  },
  history: {
    title: 'Why the cube exists',
    intro: 'It was not meant to be a puzzle.',
    timeline: [
      {
        year: '1974',
        title: 'A teaching tool',
        text: 'Ernő Rubik, an architect and teacher in Budapest, wanted a simple model to show his students how objects sit together in three dimensions. He built a small wooden cube that could turn on all sides, then found he could not put it back. It took him about a month to solve it the first time. He called it "Bűvös kocka", the Magic Cube.',
      },
      {
        year: '1975',
        title: 'Patented in Hungary',
        text: 'Rubik filed for a Hungarian patent on 30 January 1975. It was granted in 1977, by which time he had improved the mechanism so the cube turned smoothly without falling apart.',
      },
      {
        year: '1977',
        title: 'First sold in Hungary',
        text: 'The first cubes reached Hungarian toy shops at the end of 1977, each with a small instruction booklet. Nobody advertised it. People handed it to friends, and it travelled from hand to hand until the shops ran out.',
      },
      {
        year: '1980',
        title: 'A world craze',
        text: 'The American company Ideal Toy Corp licensed the cube and launched it around the world in 1980 under a new name: Rubik\'s Cube. It sold faster than factories could make it, and copies filled the gaps. About 100 million cubes, official and copy, were sold by 1982.',
      },
      {
        year: '1982',
        title: 'First world championship',
        text: 'Budapest hosted the first world championship in June 1982. Sixteen-year-old Minh Thai from Los Angeles won with a time of 22.95 seconds. By then the craze was cooling, and for a while the cube nearly vanished from shops.',
      },
      {
        year: '2004',
        title: 'Speedcubing grows up',
        text: 'The internet brought cubers back together. The World Cube Association was founded in 2004 and still sets the rules and keeps the records for official competitions. New puzzles, smoother cubes and faster methods arrived every year.',
      },
      {
        year: '2010',
        title: 'God\'s number',
        text: 'In 2010 a small team of mathematicians proved that every position can be solved in 20 moves or fewer. People had wondered about the limit for decades and nicknamed it "God\'s number".',
      },
      {
        year: 'Today',
        title: 'Still turning',
        text: 'More than 500 million Rubik\'s Cubes had been sold by 2024. The fastest solvers in the world now finish in around three seconds, and new records are set every year.',
      },
    ],
    legacy: {
      title: 'What it became',
      text: 'The cube is now a sport, a hobby and a teaching tool all at once. Speedcubers compete on the 3×3 and on more than a dozen other puzzles, from the 2×2 to the 7×7. Most cubers never compete at all: they meet in school clubs and online groups, share algorithms, and help beginners through a first solve, which is what this guide is for.',
    },
  },
  glossary: {
    title: 'Glossary',
    intro: 'Words you will hear from other cubers.',
    items: [
      { term: 'Algorithm', text: 'A fixed sequence of turns that moves certain pieces and leaves the rest alone. Cubers often shorten it to "alg".' },
      { term: 'Scramble', text: 'A random sequence of turns that mixes up the cube. Competitions use the same scramble for everyone in a round.' },
      { term: 'Notation', text: 'The letters used to write moves down: R, L, U, D, F and B, with \' and 2 for variations.' },
      { term: 'Layer', text: 'One slice of the cube: top, middle or bottom. The beginner method solves one layer at a time.' },
      { term: 'Face', text: 'One of the six flat sides of the cube, named after its centre colour: white face, green face and so on.' },
      { term: 'Centre', text: 'The single-colour piece in the middle of a face. Face turns never move centres, so they fix where every other piece belongs.' },
      { term: 'Edge', text: 'A piece with two stickers. There are twelve, and four of them sit around each centre.' },
      { term: 'Corner', text: 'A piece with three stickers. There are eight, one at each corner of the cube.' },
      { term: 'F2L', text: 'First two layers. A faster method that solves a corner and an edge of the middle layer together.' },
      { term: 'OLL', text: 'Orienting the last layer: turning the pieces of the last layer so that face shows one colour.' },
      { term: 'PLL', text: 'Permuting the last layer: moving the pieces of the last layer into the right places.' },
      { term: 'Trigger', text: 'A short sequence, usually four moves, that turns up again and again in algorithms. R U R\' U\' is the most common one.' },
      { term: 'Sune', text: 'A well-known last-layer algorithm, R U R\' U R U2 R\'. Many faster methods are built on it.' },
      { term: "God's number", text: 'The largest number of moves needed to solve any position. For the 3×3 cube it is 20.' },
      { term: 'PB (personal best)', text: 'Your fastest solve ever. Even world champions keep a PB and chase a new one.' },
      { term: 'Look-ahead', text: 'Planning your next moves while your hands are still turning. It matters more than turning fast.' },
      { term: 'WCA', text: 'The World Cube Association, founded in 2004. It sets the rules and keeps the records for official competitions.' },
      { term: 'Finger trick', text: 'A way of turning a face with one finger instead of the whole hand. It makes algorithms faster and smoother.' },
    ],
  },
  footer: {
    tagline: 'Learn the cube, one turn at a time.',
    credit: 'Built for the cubing community.',
    source: 'Source on GitHub',
  },
};

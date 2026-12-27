// UI dictionary (English). vi.js mirrors every key.
export default {
  code: 'en',
  name: 'English',
  meta: { description: "An interactive 3D Rubik's cube, a step-by-step beginner guide that reads your cube after every move, and the story of the cube." },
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
    keyboard: { title: 'Keyboard', text: 'Type R, L, U, D, F or B to turn that face clockwise. Hold Shift to turn it the other way.' },
    drag: { title: 'Drag to look', text: 'Drag the empty space around the cube to turn it and peek at every face.' },
    turn: { title: 'Drag a sticker to turn', text: 'Press on a sticker and drag toward a neighbour to turn that layer once. On a phone, use the move buttons below.' },
    slice: { title: 'Middle slice', text: 'Drag a sticker from the middle row or column of a face to turn the slice between two faces (M, E, S).' },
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
    moveCount: '{n} moves',
  },
  basics: {
    title: 'The basics',
    intro: 'Six faces, six centres that never move, and a short alphabet of turns. That is the whole cube.',
    partsTitle: 'Three kinds of piece',
    parts: [
      { name: 'Centre', text: 'One sticker. It never leaves its face, so it names the face: the white centre is always opposite the yellow one.' },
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
          "<p><strong>How to do it:</strong> find a white corner in the top layer. Turn the top face until it sits directly above its home, at the top-front-right. Then repeat <code>R U R' U'</code> until the corner drops in with white facing down. It takes 1, 3 or 5 rounds, depending on which way the white sticker points.</p>" +
          "<p>If a white corner is in the bottom layer but twisted or in the wrong slot, turn the bottom face until that slot is at the bottom-front-right, then do <code>R U R'</code> once. The corner lifts up into the top layer, where you can insert it the normal way.</p>",
        alg: "R U R' U' — with the corner at the top-front-right, repeat until it sits correctly. Use R U R' once to lift a wrong corner out of the bottom layer.",
        tips: [
          'If the corner will not drop in → check that it is directly above its home slot, at the top-front-right. Move it there with turns of the top face, not by turning the cube.',
          'If you did the four moves two or four times and nothing happened → that is normal. Keep going: the corner clicks into place after an odd number of rounds (1, 3 or 5).',
          "If a corner is in the top layer but twisted, with white on the side → that is normal before it drops in. Keep it above its home and repeat R U R' U' until white faces down.",
          "If a white corner is in the bottom layer but twisted or in the wrong slot → turn the bottom face to bring that slot to the bottom-front-right and do R U R' once. The corner lifts up into the top layer.",
          'If the white face looks finished but a side sticker in the bottom row is wrong → two corners are swapped. Lift one out, solve the other, then come back to it. The step is done only when the bottom row of every side matches too.',
          'If you turned the cube to bring a corner to the front → reset your grip: white on the bottom, green in front, yellow on top. The four moves only work from that angle.',
          'If you have repeated many times with no change → you are working on the wrong corner. Before every round, check that the corner you want is at the top-front-right.',
        ],
      },
      middle: {
        title: 'The middle layer',
        goal: 'Two layers are solved: the white face on the bottom and the bottom two rows of every side face.',
        body:
          '<p>The middle layer has four edges, and none of them has a white or a yellow sticker. Find one of them in the top layer. Turn the top face until its side sticker matches the centre below it, so the edge and the centre make a small upright T.</p>' +
          '<p>The sticker on the yellow face tells you where the edge goes: to the left or to the right of the T.</p>' +
          "<ol><li>If the edge goes to the right, do <code>U R U' R' U' F' U F</code>.</li><li>If the edge goes to the left, do <code>U' L' U L U F U' F'</code>.</li></ol>" +
          '<p>Keep going until all four edges are in place. The corners are never touched in this step.</p>',
        alg: "U R U' R' U' F' U F — when the edge goes to the right. When it goes to the left: U' L' U L U F U' F'.",
        tips: [
          'If an edge is in the middle layer but wrong or flipped → hold that slot at the front-right and do the right-hand algorithm once. The edge pops out, and you can place it properly.',
          'If you cannot find an edge without white or yellow stickers → all four are already in the middle layer. One of them is in the wrong slot: pop it out and start again with it.',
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
          "<p><code>F R U R' U' F'</code> moves you one shape forward: dot, then L, then line, then cross. Before each round, the L must sit at the back-left of the yellow face and the line must run across from left to right. If the shape is somewhere else, turn only the yellow face to move it there.</p>" +
          '<p>Check the shape, set it, do the algorithm, and check again. Repeat until the cross appears.</p>',
        alg: "F R U R' U' F' — dot to L, L to line, line to cross. Up to three rounds.",
        tips: [
          'If you did the algorithm and the shape did not change → the shape was in the wrong position before you started. Turn the yellow face to put the L at the back-left or the line across, then try again.',
          'If you are not sure which shape you see → count the yellow edge stickers. None is a dot, two side by side is an L, two opposite each other is a line, four is the cross.',
          'If the white face came apart → a front turn went the wrong way. F is clockwise as you look at the front face, and the last move F\' is the reverse. Undo and go one letter at a time.',
          'If the side colours of the cross edges are mixed → that is correct for now. Nothing on the sides matters until the last step.',
          'If you have done the algorithm three times with no cross → count your moves. The sequence has six turns and starts and ends with a front turn.',
          'If you tilted the cube to check the yellow stickers → set it back down before you continue: white on the bottom, green in front, yellow on top. The algorithm only works from that angle.',
          'If the shape changes but never reaches the cross → you are skipping the set-up. Set the shape before every round, not only before the first.',
        ],
      },
      pllCorners: {
        title: 'Put the yellow corners in place',
        goal: 'Every yellow corner sits between its two matching centres. The corners may still be twisted, so the yellow face is not finished yet.',
        body:
          '<p>A corner is in the right place when its two side colours match the two centres beside it. It does not matter which way the yellow sticker points yet.</p>' +
          "<p>Turn the yellow face until exactly one corner is in the right place. Put that corner at the front-right, then do <code>U R U' L' U R' U' L</code>. The other three corners move around until each one sits between its matching centres. You may need the algorithm twice.</p>" +
          "<p>If no corner is in the right place, or two corners are simply swapped, do <code>R U R' U' R' F R2 U' R' U' R U R' F'</code> once. It swaps two corners. Then continue with the algorithm above.</p>",
        alg: "U R U' L' U R' U' L — keeps the front-right corner and moves the other three. Repeat until every corner sits between its centres. If no corner is right or two are simply swapped, first do R U R' U' R' F R2 U' R' U' R U R' F' once.",
        tips: [
          'If every corner is between the right centres but the yellow stickers point sideways → the corners are placed, not twisted. That is this step done. Twisting comes next.',
          'If no corner is in the right place → do R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\' once to swap two corners, then continue with the algorithm.',
          'If two corners are in the right place → the other two are simply swapped. Do R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\' once, then look again.',
          'If you turned the whole cube to bring a corner to the front-right → turn the yellow face instead. The white face stays on the bottom and green stays in front.',
          'If the corners keep moving but never land → check that the corner at the front-right really was in the right place before you started. If it was not, the algorithm moves the wrong three.',
          'If a corner is right but "the wrong way round" → that still counts as placed. A corner is placed when its two side colours match, whichever way the yellow sticker points.',
          'If the white face or the middle layer broke → an L turn went the wrong way. L\' is a counter-clockwise turn of the left face, as if you were looking straight at it. Undo and try again.',
        ],
      },
      ollCorners: {
        title: 'Twist the yellow corners',
        goal: 'The whole yellow face is yellow.',
        body:
          "<p>This step twists each corner until its yellow sticker joins the yellow face. One short sequence does all the work: <code>R' D' R D</code>.</p>" +
          "<p>Turn the yellow face until a corner that still needs twisting is at the front-right. Do <code>R' D' R D</code> two or four times, until that corner's yellow sticker joins the face. Then stop, turn only the yellow face to bring the next unsolved corner to the front-right, and repeat.</p>" +
          '<p>The rest of the cube will look broken while you work. It is not. Do not stop halfway and do not turn any other face between corners. The cube repairs itself when the last corner is twisted.</p>',
        alg: "R' D' R D — repeat it 2 or 4 times on the corner at the front-right, then turn the yellow face to bring the next corner there.",
        tips: [
          'If the cube looks scrambled after a few rounds → keep going. Only the yellow face is being solved right now; the rest comes back when the last corner is twisted.',
          'If you turned the whole cube to reach the next corner → do not. Turn only the yellow face. Turning the cube changes which face is front, and the sequence stops working.',
          'If a yellow sticker still points sideways after four rounds → you stopped early or did extra moves. Each corner takes two or four rounds, never one, three or five.',
          'If the yellow face is done but the rest of the cube is a mess → you turned another face between corners, or stopped before the last corner was finished. Undo back to the start of this step and repeat it without pauses.',
          'If the corner at the front-right is already yellow → leave it alone. Turn the yellow face to bring an unsolved corner there instead. Twisting a finished corner un-solves it.',
          'If your moves feel backwards → check the apostrophes. R\' and D\' are counter-clockwise turns of the right and bottom faces, as if you were looking straight at each one.',
          'If you got lost halfway → use Undo to go back to the start of this step, not of the whole solve. Everything you did before this step is still safe.',
        ],
      },
      pllEdges: {
        title: 'Line up the yellow edges',
        goal: 'The cube is solved: every face is a single colour.',
        body:
          '<p>Three yellow edges are out of line, or all four are. Turn the yellow face until at least one edge sits between the two centres that match its colours. Usually one edge is right already.</p>' +
          "<p>Put the cube so that solved edge is at the back, then do <code>R U' R U R U R U' R' U' R2</code>. The other three edges move around one place. Check the cube: if it is not solved yet, set it up the same way and run the algorithm again.</p>" +
          '<p>If all four edges are wrong, do the algorithm once from any position. Then one edge will be right, and you can continue.</p>',
        alg: "R U' R U R U R U' R' U' R2 — keeps the back edge and moves the other three. Up to two rounds.",
        tips: [
          'If the algorithm did not solve the cube → one edge is still out of place. Turn the yellow face to find the edge that is right, put it at the back, and do the algorithm again.',
          'If you cannot find an edge that is right → do the algorithm once from any position, then look again. One edge will be right now.',
          'If you held a correct edge at the front or the side → the algorithm moves the wrong three edges. The correct edge has to be at the back.',
          'If the white face came apart → a right turn went the wrong way, or you missed the final R2. Undo and count: eleven turns in total, and the last one is a half turn.',
          'If the cube is solved except that the yellow face is turned → just turn the yellow face to line it up. You did it.',
          'If you spun the cube to put the edge at the back → turn the yellow face instead. The white face stays on the bottom and green stays in front.',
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
      { term: 'Centre', text: 'The single-colour piece in the middle of a face. Centres never move, so they fix where every other piece belongs.' },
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

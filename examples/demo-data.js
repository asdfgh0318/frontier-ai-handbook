/* Specimen data for the two specimen pages (chapters/_template/00-template.html and
 * examples/viz-demo.html) and for index.html?demo and review.html?demo.
 *
 * It is NOT handbook content and is never loaded by a real page. Pages that load it run in
 * demo mode (see core.js): their learning state is kept under a separate localStorage prefix,
 * so trying the components here never touches the reader's real review schedule.
 *
 * It is also the reference for the shape of a registration: chapters with `minutes`,
 * nodes, and prompts whose id is '<node id>.<slug>'. Rules: CONTRACT.md, section 3.
 */
window.HANDBOOK.register({
  track: 'foundations',
  chapters: [
    { path: 'chapters/_template/00-template.html', title: 'Chapter template: one step downhill', minutes: 12 }
  ],
  nodes: [
    { id: 'foundations.template-loss', title: 'Specimen: squared error', track: 'foundations',
      summary: 'A specimen node. One number that says how wrong a prediction is: the difference from the target, squared.',
      prereqs: [], chapter: 'chapters/_template/00-template.html#loss', videos: [], repos: [] },
    { id: 'foundations.template-step', title: 'Specimen: one gradient step', track: 'foundations',
      summary: 'A second specimen node. Move the parameter against the slope of the loss, scaled by the learning rate. It depends on the first node and on an id that is not on the map yet.',
      prereqs: ['foundations.template-loss', 'foundations.vectors'],
      chapter: 'chapters/_template/00-template.html#step', videos: [], repos: [] }
  ],
  prompts: [
    { id: 'foundations.template-loss.why-square',
      q: 'Squared error squares the difference between prediction and target. Name two things the squaring does.',
      a: 'It makes every miss count as positive, and it makes a large miss count far more than a small one.' },
    { id: 'foundations.template-loss.zero',
      q: 'A model\'s squared error on an example is exactly 0. What does that tell you about its prediction?',
      a: 'The prediction equals the target.' },
    { id: 'foundations.template-step.direction',
      q: 'The slope of the loss at the current `w` is positive. Which way does a gradient-descent step move `w`, and why?',
      a: 'Down: it subtracts. A positive slope means the loss rises as `w` grows, so lower loss lies at smaller `w`.' },
    { id: 'foundations.template-step.diverge',
      q: 'You run gradient descent on L(w) = w² and the loss grows at every step. Which single change fixes it?',
      a: 'Lower the learning rate',
      choices: ['Raise the learning rate', 'Run more steps', 'Start closer to the minimum'],
      why: 'Each step multiplies w by (1 − 2η). With η above 1 that factor is below −1, so w flips sign and grows, wherever it starts.' }
  ]
});

window.HANDBOOK.register({
  track: 'training',
  chapters: [
    { path: 'examples/viz-demo.html', title: 'Component demo: figures that ask first', minutes: 10 }
  ],
  nodes: [
    { id: 'training.demo-descent', title: 'Specimen: descent on a surface', track: 'training',
      summary: 'A specimen node. Gradient descent in two dimensions: why a narrow valley makes it zigzag.',
      prereqs: ['foundations.template-step'], chapter: 'examples/viz-demo.html#descent', videos: [], repos: [] },
    { id: 'training.demo-matrix', title: 'Specimen: a matrix moves the grid', track: 'training',
      summary: 'A specimen node. A 2×2 matrix is described by where it sends the two unit arrows.',
      prereqs: [], chapter: 'examples/viz-demo.html#matrix', videos: [], repos: [] }
  ],
  prompts: [
    { id: 'training.demo-descent.zigzag',
      q: 'In a long, narrow valley, plain gradient descent zigzags from wall to wall instead of running along the floor. Why?',
      a: 'The slope across the valley is much steeper than the slope along it, so most of each step points across.' },
    { id: 'training.demo-matrix.columns',
      q: 'What do the two columns of a 2×2 matrix tell you about the transformation?',
      a: 'Where the two unit arrows land: the first column is the image of î, the second the image of ĵ.' },
    { id: 'training.demo-matrix.det-zero',
      q: 'A 2×2 matrix has determinant 0. What has it done to the plane?',
      a: 'Squashed it onto a line (or a single point): every area becomes zero.' }
  ]
});

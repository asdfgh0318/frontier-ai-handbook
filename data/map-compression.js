/* Knowledge map and chapter list for the "compression" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters, map nodes and review prompts".
 */
window.HANDBOOK.register({
  track: 'compression',

  // Chapters in reading order. path is relative to the repository root.
  chapters: [
    // { path: 'chapters/compression/01-example-slug.html', title: 'Example title', minutes: 25 },
  ],

  // Concepts. id is 'compression.<slug>'. prereqs may name ids from any track.
  nodes: [
    // {
    //   id: 'compression.example-slug',
    //   title: 'Example concept',
    //   track: 'compression',
    //   summary: 'One or two plain sentences: what it is and why it matters.',
    //   prereqs: [],
    //   chapter: 'chapters/compression/01-example-slug.html',
    //   videos: [{ title: 'Video title', url: 'https://www.youtube.com/watch?v=...', by: 'Channel', minutes: 20 }],
    //   repos: [{ name: 'owner/repo', url: 'https://github.com/owner/repo', note: 'what to look at' }]
    // },
  ],

  // Review prompts. id is '<node id>.<slug>'. At least one per node, three to eight per chapter.
  // Each one is placed in its chapter with <div class="recall" data-prompt="..."></div>.
  prompts: [
    // { id: 'compression.example-slug.what-it-trades',
    //   q: 'One question about one idea, answerable in a sentence without the text in view.',
    //   a: 'The one right answer, in a sentence.' },
  ]
});

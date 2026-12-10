/* Knowledge map and chapter list for the "harness" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters, map nodes and review prompts".
 */
window.HANDBOOK.register({
  track: 'harness',

  // Chapters in reading order. path is relative to the repository root.
  chapters: [
    // { path: 'chapters/harness/01-example-slug.html', title: 'Example title', minutes: 25 },
  ],

  // Concepts. id is 'harness.<slug>'. prereqs may name ids from any track.
  nodes: [
    // {
    //   id: 'harness.example-slug',
    //   title: 'Example concept',
    //   track: 'harness',
    //   summary: 'One or two plain sentences: what it is and why it matters.',
    //   prereqs: [],
    //   chapter: 'chapters/harness/01-example-slug.html',
    //   videos: [{ title: 'Video title', url: 'https://www.youtube.com/watch?v=...', by: 'Channel', minutes: 20 }],
    //   repos: [{ name: 'owner/repo', url: 'https://github.com/owner/repo', note: 'what to look at' }]
    // },
  ],

  // Review prompts. id is '<node id>.<slug>'. At least one per node, three to eight per chapter.
  // Each one is placed in its chapter with <div class="recall" data-prompt="..."></div>.
  prompts: [
    // { id: 'harness.example-slug.what-it-trades',
    //   q: 'One question about one idea, answerable in a sentence without the text in view.',
    //   a: 'The one right answer, in a sentence.' },
  ]
});

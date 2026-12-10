/* Knowledge map and chapter list for the "inference" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters and map nodes".
 */
window.HANDBOOK.register({
  track: 'inference',

  // Chapters in reading order. path is relative to the repository root.
  chapters: [
    // { path: 'chapters/inference/01-example-slug.html', title: 'Example title' },
  ],

  // Concepts. id is 'inference.<slug>'. prereqs may name ids from any track.
  nodes: [
    // {
    //   id: 'inference.example-slug',
    //   title: 'Example concept',
    //   track: 'inference',
    //   summary: 'One or two plain sentences: what it is and why it matters.',
    //   prereqs: [],
    //   chapter: 'chapters/inference/01-example-slug.html',
    //   videos: [{ title: 'Video title', url: 'https://www.youtube.com/watch?v=...', by: 'Channel', minutes: 20 }],
    //   repos: [{ name: 'owner/repo', url: 'https://github.com/owner/repo', note: 'what to look at' }]
    // },
  ]
});

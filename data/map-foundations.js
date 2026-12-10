/* Knowledge map and chapter list for the "foundations" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters and map nodes".
 */
window.HANDBOOK.register({
  track: 'foundations',

  // Chapters in reading order. path is relative to the repository root.
  chapters: [
    // { path: 'chapters/foundations/01-example-slug.html', title: 'Example title' },
  ],

  // Concepts. id is 'foundations.<slug>'. prereqs may name ids from any track.
  nodes: [
    // {
    //   id: 'foundations.example-slug',
    //   title: 'Example concept',
    //   track: 'foundations',
    //   summary: 'One or two plain sentences: what it is and why it matters.',
    //   prereqs: [],
    //   chapter: 'chapters/foundations/01-example-slug.html',
    //   videos: [{ title: 'Video title', url: 'https://www.youtube.com/watch?v=...', by: 'Channel', minutes: 20 }],
    //   repos: [{ name: 'owner/repo', url: 'https://github.com/owner/repo', note: 'what to look at' }]
    // },
  ]
});

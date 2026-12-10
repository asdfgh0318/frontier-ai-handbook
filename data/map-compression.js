/* Knowledge map and chapter list for the "compression" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters and map nodes".
 */
window.HANDBOOK.register({
  track: 'compression',

  // Chapters in reading order. path is relative to the repository root.
  chapters: [
    // { path: 'chapters/compression/01-example-slug.html', title: 'Example title' },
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
  ]
});

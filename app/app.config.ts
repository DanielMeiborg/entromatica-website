export default defineAppConfig({
  seo: {
    title: 'Entromatica',
    description: 'A library for constructing, simulating and analyzing markov chains.',
  },
  header: {
    title: 'Entromatica',
  },
  // Footer icons (keys are Simple Icons names)
  socials: {
    rust: 'https://crates.io/crates/entromatica',
    docsdotrs: 'https://docs.rs/entromatica',
    github: 'https://github.com/DanielMeiborg/entromatica',
  },
  // Header GitHub link points to the library instead (see AppHeaderCTA.vue)
  github: false,
  ui: {
    colors: {
      primary: 'amber',
    },
  },
})

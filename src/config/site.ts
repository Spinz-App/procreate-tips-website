export const site = {
  name: 'Procreate Tips',
  handle: '@procreate.tips',
  url: 'https://procreatetips.com',
  description:
    'Procreate Tips is a daily showcase of Procreate art, inspiration, and technique, featuring artists from around the world and the brushes and tools behind their work.',
  shortDescription: 'Daily Procreate art, inspiration, and technique you can actually use.',
  email: 'jason.procreate.tips@gmail.com',
  founder: {
    name: 'Jason Elwood',
    role: 'Founder and curator',
    bio: 'Procreate Tips is curated by Jason Elwood, who has been featuring Procreate artists from around the world since 2020. What started as a way to share inspiring work has grown into a community of over 600,000 artists and art lovers, along with the brushes, courses, and tools they swear by.'
  },
  socials: [
    { label: 'Instagram', handle: '@procreate.tips', url: 'https://www.instagram.com/procreate.tips/' },
    { label: 'Facebook', handle: 'Procreate Tips', url: 'https://www.facebook.com/procreatetips' },
    { label: 'Linktree', handle: 'linktr.ee/procreatetips', url: 'https://linktr.ee/procreatetips' }
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Tips', href: '/tips' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ]
} as const;

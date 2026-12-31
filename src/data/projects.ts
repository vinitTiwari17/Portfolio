export type Project = {
  id: string
  name: string
  text: string
  live: string
  code: string
  preview: string[]
}

export const projects: Project[] = [
  {
    id: 'bugtrail',
    name: 'BugTrail',
    text: 'An error tracker that shows app errors on a dashboard. Built with React, TypeScript, Node, Express and MongoDB.',
    live: 'https://bugtrail-xi.vercel.app',
    code: 'https://github.com/vinitTiwari17/Bugtrail',
    preview: ['TypeError · 12 events', 'NetworkError · 4 events', 'RangeError · 1 event'],
  },
  {
    id: 'kindlink',
    name: 'KindLink',
    text: 'A community platform that you can try live in your browser.',
    live: 'https://kindlink-eta.vercel.app',
    code: 'https://github.com/vinitTiwari17/kindlink',
    preview: ['Community', 'People', 'Connect'],
  },
  {
    id: 'easyreserve',
    name: 'EasyReserve',
    text: 'A reservation app for making bookings online.',
    live: 'https://easyreserve-ashen.vercel.app',
    code: 'https://github.com/vinitTiwari17/easyreserve',
    preview: ['Pick a date', 'Choose a time', 'Reserve'],
  },
]
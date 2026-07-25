export interface Book {
  asin: string
  title: string
  author: string
}

export const books: Book[] = [
  {
    asin: 'B077NXPL4L',
    title: 'The Road Less Stupid: Advice from the Chairman of the Board',
    author: 'Keith J. Cunningham',
  },
  {
    asin: 'B00G3L1C2K',
    title: 'The Body Keeps the Score: Brain, Mind, and Body in the Healing of Trauma',
    author: 'Bessel van der Kolk, M.D.',
  },
  {
    asin: 'B07D23CFGR',
    title: 'Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones',
    author: 'James Clear',
  },
]

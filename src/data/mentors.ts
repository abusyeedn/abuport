// Shared with MentorsPage.tsx (renders the grid) and seoConfig.ts (builds the
// /mentors page's structured data) - one list instead of two copies drifting
// apart. `image` left empty renders an initials avatar instead of a broken
// <img>. `platform` picks the link icon; `url` is where the name/photo
// clicks through to.
export type MentorCategory = 'design' | 'product'

export type Mentor = {
  name: string
  note: string
  category: MentorCategory
  platform: 'linkedin' | 'youtube'
  url: string
  image?: string
}

// `note` is their own LinkedIn headline/role, not a personal story - the
// one place for "why they're on this list" is the page subtitle, not
// repeated on every card.
export const MENTORS: Mentor[] = [
  { name: 'Anil Reddy', note: 'Founder of Lollypop Design Studio and the How UX Works YouTube channel, now building Happy Pet Care.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/anildesign/', image: '/gallery/mentors/anil-reddy.jpg' },
  { name: 'Vishnu S', note: 'Product and UX designer at Venzo Technologies.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/vishnu-s-330881189/', image: '/gallery/mentors/vishnu-s.jpg' },
  { name: 'Chethan KVS', note: 'AI-powered design workflows and Figma-to-code, via Don’t Be an NPC.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/chethankvs/', image: '/gallery/mentors/chethan-kvs.jpg' },
  { name: 'Vijay Verma', note: 'UI/UX teardowns and design breakdowns, now building his own games.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/realvjy/', image: '/gallery/mentors/vijay-verma.jpg' },
  { name: 'Anik Jain', note: 'Creative Director at DZ!NR, logo and brand identity work, TEDx speaker.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/anikjaindesign/', image: '/gallery/mentors/anik-jain.jpg' },
  { name: 'Abhinav Chhikara', note: 'Memetic Design, brand and meme-driven design thinking.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/abnux/', image: '/gallery/mentors/abhinav-chhikara.jpg' },
  { name: 'RK', note: 'Design work I follow.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/rkdotxyz/', image: '/gallery/mentors/rk.jpg' },
  { name: 'Harsh Raj Gond', note: 'Senior Product Designer, 5+ years designing AI-integrated product experiences.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/harsh-raj-gond-a2670b135/', image: '/gallery/mentors/harsh-raj-gond.jpg' },
  { name: 'Rashmi Asokan', note: 'Senior Product Designer at SuperOps, formerly a fractional designer at Kynhood.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/rashmi-asokan/', image: '/gallery/mentors/rashmi-asokan.jpg' },
  { name: 'Sushrut Mangeshikar', note: 'Digital product designer at Rimigo, based in Bengaluru.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/sushrutm/', image: '/gallery/mentors/sushrut-mangeshikar.jpg' },
  { name: 'Mohit Yagnik', note: 'UX designer and digital strategist.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/mohityagnik/', image: '/gallery/mentors/mohit.jpg' },
  { name: 'Vadivel G', note: 'Director of Product Design at Kissflow, organizes Design x AI Meetups in Chennai.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/vadivel-design/', image: '/gallery/mentors/vadivel-g.jpg' },
  { name: 'Vinoy Daniel', note: 'Enterprise product design leader at IBM, working across strategy and execution.', category: 'design', platform: 'linkedin', url: 'https://www.linkedin.com/in/vinoydaniel/', image: '/gallery/mentors/vinoy-daniel.jpg' },
  { name: 'Dhanush N Kuttuva', note: 'Someone I learn from.', category: 'product', platform: 'linkedin', url: 'https://www.linkedin.com/in/dhanush-n-kuttuva-55150015/' },
  { name: 'Sriram Sumoorthy', note: 'Someone I learn from.', category: 'product', platform: 'linkedin', url: 'https://www.linkedin.com/in/sriramsumoorthy/' },
  { name: 'Nimay Bagadia', note: 'Someone I learn from.', category: 'product', platform: 'linkedin', url: 'https://www.linkedin.com/in/nimaybagadia/' },
  { name: 'Sharmila Sekar', note: 'Someone I learn from.', category: 'product', platform: 'linkedin', url: 'https://www.linkedin.com/in/sharmila-sekar/' },
  { name: 'Mynam Dhanush', note: 'Someone I learn from.', category: 'product', platform: 'linkedin', url: 'https://www.linkedin.com/in/mynam-dhanush/' },
]

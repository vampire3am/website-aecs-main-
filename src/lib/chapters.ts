export const chapters = [
  { id: 'headquarters', name: 'The beginning', place: 'AECS headquarters', title: ['Your world.', 'Without limits.'], description: 'A different country. A new perspective. An education that opens up your world. Your next chapter begins here.' },
  { id: 'reception', name: 'Meet AECS', place: 'The reception', title: ['Big ambitions.', 'Human beginnings.'], description: 'Every journey starts with a conversation. Step inside, find your bearings, and make room for what comes next.' },
  { id: 'destinations', name: 'Your destination', place: 'Global destination centre', title: ['A whole world.', 'One next chapter.'], description: 'Follow your curiosity across the globe. Choose a destination and discover where your education could take you.' },
  { id: 'universities', name: 'Places to grow', place: 'University research gallery', title: ['Find your place.', 'Build your future.'], description: 'Look beyond a name. Explore programmes, ask better questions and find the learning environment that feels right for you.' },
  { id: 'consultation', name: 'A conversation', place: 'The consultation room', title: ['Your questions.', 'Our starting point.'], description: 'Bring your ambitions, your uncertainties and your big what-ifs. Make a plan for a conversation about your next step.' },
  { id: 'stories', name: 'Real perspectives', place: 'Student success gallery', title: ['New places.', 'Real perspectives.'], description: 'Behind every destination is a personal journey. A space for genuine student voices, shared in their own words.' },
  { id: 'contact', name: 'Your next chapter', place: 'The possibility portal', title: ['This is only', 'the beginning.'], description: 'The world is full of possibilities. Take your questions, follow your ambition, and make the next step your own.' },
] as const;
export type ChapterId = typeof chapters[number]['id'];

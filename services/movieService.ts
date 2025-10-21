import { Movie } from '../types';

// Using picsum for placeholder images
const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'The Shawshank Redemption',
    year: 1994,
    rating: 9.3,
    duration: '142 min',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    posterUrl: 'https://picsum.photos/seed/shawshank/400/600',
    coverUrl: 'https://picsum.photos/seed/shawshank-cover/1280/720',
    genres: ['Drama'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [
        { server: 'Server 1', url: '#' },
        { server: 'Server 2', url: '#' },
        { server: 'Server 3', url: '#' },
        { server: 'Server 4', url: '#' }
    ],
    downloadLinks: [
        { quality: '4K', links: [{ mirror: 'Mirror 1', url: '#' }, { mirror: 'Mirror 2', url: '#' }] },
        { quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }, { mirror: 'Mirror 2', url: '#' }, { mirror: 'Mirror 3', url: '#' }] },
        { quality: '720p', links: [{ mirror: 'Mirror 1', url: '#' }, { mirror: 'Mirror 2', url: '#' }] },
        { quality: '480p', links: [{ mirror: 'Mirror 1', url: '#' }] }
    ]
  },
  {
    id: 2,
    title: 'The Godfather',
    year: 1972,
    rating: 9.2,
    duration: '175 min',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    posterUrl: 'https://picsum.photos/seed/godfather/400/600',
    coverUrl: 'https://picsum.photos/seed/godfather-cover/1280/720',
    genres: ['Crime', 'Drama'],
    languages: ['English'],
    type: 'Movie',
     streamLinks: [
        { server: 'Server 1', url: '#' },
        { server: 'Server 2', url: '#' },
        { server: 'Server 3', url: '#' },
        { server: 'Server 4', url: '#' }
    ],
    downloadLinks: [
        { quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }, { mirror: 'Mirror 2', url: '#' }] },
        { quality: '720p', links: [{ mirror: 'Mirror 1', url: '#' }] },
        { quality: '480p', links: [{ mirror: 'Mirror 1', url: '#' }] }
    ]
  },
  {
    id: 3,
    title: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    duration: '152 min',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    posterUrl: 'https://picsum.photos/seed/darkknight/400/600',
    coverUrl: 'https://picsum.photos/seed/darkknight-cover/1280/720',
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }, { server: 'Server 2', url: '#' }],
    downloadLinks: [
        { quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] },
        { quality: '720p', links: [{ mirror: 'Mirror 1', url: '#' }] }
    ]
  },
  {
    id: 4,
    title: 'Pulp Fiction',
    year: 1994,
    rating: 8.9,
    duration: '154 min',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    posterUrl: 'https://picsum.photos/seed/pulpfiction/400/600',
    coverUrl: 'https://picsum.photos/seed/pulpfiction-cover/1280/720',
    genres: ['Crime', 'Drama'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }, { server: 'Fast Server', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }, { quality: '720p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 5,
    title: 'Forrest Gump',
    year: 1994,
    rating: 8.8,
    duration: '142 min',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    posterUrl: 'https://picsum.photos/seed/forrestgump/400/600',
    coverUrl: 'https://picsum.photos/seed/forrestgump-cover/1280/720',
    genres: ['Drama', 'Romance'],
    languages: ['English', 'Hindi'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 6,
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    duration: '148 min',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    posterUrl: 'https://picsum.photos/seed/inception/400/600',
    coverUrl: 'https://picsum.photos/seed/inception-cover/1280/720',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Japanese'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 7,
    title: 'The Matrix',
    year: 1999,
    rating: 8.7,
    duration: '136 min',
    description: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.',
    posterUrl: 'https://picsum.photos/seed/matrix/400/600',
    coverUrl: 'https://picsum.photos/seed/matrix-cover/1280/720',
    genres: ['Action', 'Sci-Fi'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
   {
    id: 8,
    title: 'Stranger Things',
    year: 2016,
    rating: 8.7,
    duration: '51 min',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
    posterUrl: 'https://picsum.photos/seed/strangerthings/400/600',
    coverUrl: 'https://picsum.photos/seed/strangerthings-cover/1280/720',
    genres: ['Drama', 'Fantasy', 'Horror'],
    languages: ['English'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 9,
    title: 'Parasite',
    year: 2019,
    rating: 8.6,
    duration: '132 min',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    posterUrl: 'https://picsum.photos/seed/parasite/400/600',
    coverUrl: 'https://picsum.photos/seed/parasite-cover/1280/720',
    genres: ['Comedy', 'Drama', 'Thriller'],
    languages: ['Korean', 'English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 10,
    title: 'Spirited Away',
    year: 2001,
    rating: 8.6,
    duration: '125 min',
    description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
    posterUrl: 'https://picsum.photos/seed/spiritedaway/400/600',
    coverUrl: 'https://picsum.photos/seed/spiritedaway-cover/1280/720',
    genres: ['Animation', 'Adventure', 'Family'],
    languages: ['Japanese'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 11,
    title: 'Attack on Titan',
    year: 2013,
    rating: 9.0,
    duration: '24 min',
    description: 'After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.',
    posterUrl: 'https://picsum.photos/seed/aot/400/600',
    coverUrl: 'https://picsum.photos/seed/aot-cover/1280/720',
    genres: ['Animation', 'Action', 'Adventure'],
    languages: ['Japanese', 'English'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 12,
    title: 'The Lord of the Rings: The Return of the King',
    year: 2003,
    rating: 8.9,
    duration: '201 min',
    description: 'Gandalf and Aragorn lead the World of Men against Sauron\'s army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.',
    posterUrl: 'https://picsum.photos/seed/lotr-rotk/400/600',
    coverUrl: 'https://picsum.photos/seed/lotr-rotk-cover/1280/720',
    genres: ['Action', 'Adventure', 'Drama'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 13,
    title: 'Kantara',
    year: 2022,
    rating: 8.3,
    duration: '148 min',
    description: 'When greed paves the way for betrayal, scheming and murder, a young tribal reluctantly dons the traditions of his ancestors to seek justice.',
    posterUrl: 'https://picsum.photos/seed/kantara/400/600',
    coverUrl: 'https://picsum.photos/seed/kantara-cover/1280/720',
    genres: ['Action', 'Adventure', 'Drama'],
    languages: ['Kannada', 'Hindi'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 14,
    title: 'Mirzapur',
    year: 2018,
    rating: 8.5,
    duration: '60 min',
    description: 'A shocking incident at a wedding procession ignites a series of events entangling the lives of two families in the lawless city of Mirzapur.',
    posterUrl: 'https://picsum.photos/seed/mirzapur/400/600',
    coverUrl: 'https://picsum.photos/seed/mirzapur-cover/1280/720',
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Hindi'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
   {
    id: 15,
    title: 'Interstellar',
    year: 2014,
    rating: 8.6,
    duration: '169 min',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    posterUrl: 'https://picsum.photos/seed/interstellar/400/600',
    coverUrl: 'https://picsum.photos/seed/interstellar-cover/1280/720',
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 16,
    title: 'The Queen\'s Gambit',
    year: 2020,
    rating: 8.6,
    duration: '394 min',
    description: 'Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess in 1960s USA. But child stardom comes at a price.',
    posterUrl: 'https://picsum.photos/seed/queensgambit/400/600',
    coverUrl: 'https://picsum.photos/seed/queensgambit-cover/1280/720',
    genres: ['Drama'],
    languages: ['English'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 17,
    title: 'The Prestige',
    year: 2006,
    rating: 8.5,
    duration: '130 min',
    description: 'After a tragic accident, two stage magicians in 1890s London engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.',
    posterUrl: 'https://picsum.photos/seed/prestige/400/600',
    coverUrl: 'https://picsum.photos/seed/prestige-cover/1280/720',
    genres: ['Drama', 'Mystery', 'Sci-Fi'],
    languages: ['English'],
    type: 'Movie',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  },
  {
    id: 18,
    title: 'Sacred Games',
    year: 2018,
    rating: 8.5,
    duration: '50 min',
    description: 'A link in their pasts leads an honest cop to a fugitive gang boss, whose cryptic warning spurs the officer on a quest to save Mumbai from cataclysm.',
    posterUrl: 'https://picsum.photos/seed/sacredgames/400/600',
    coverUrl: 'https://picsum.photos/seed/sacredgames-cover/1280/720',
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Hindi'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  }
  {
    id: 19,
    title: 'Sacredfdfd Games',
    year: 20158,
    rating: 85.5,
    duration: '505 min',
    description: 'A link in their pasts leads an honest cop to a fugitive gang boss, whose cryptic warning spurs the officer on a quest to save Mumbai from cataclysm.',
    posterUrl: 'https://fetchpik.com/images/fetchpik.com-pryT2CXAsJ.jpg',
    coverUrl: 'https://picsum.45photos/seed/sacredgames-cover/1280/720',
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Hindi'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  }
  {
    id: 20,
    title: 'Sacsdfred Games',
    year: 20168,
    rating: 8.53,
    duration: '520 min',
    description: 'A link in their pasts leads an honest cop to a fugitive gang boss, whose cryptic warning spurs the officer on a quest to save Mumbai from cataclysm.',
    posterUrl: 'https://fetchpik.com/images/fetchpik.com-pryT2CXAsJ.jpg',
    coverUrl: 'https://picsum.ph545otos/seed/sacredgames-cover/1280/720',
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Hindi'],
    type: 'Web Series',
    streamLinks: [{ server: 'Server 1', url: '#' }],
    downloadLinks: [{ quality: '1080p', links: [{ mirror: 'Mirror 1', url: '#' }] }]
  }

];

// Functions to simulate API calls

export const getMovies = (): Movie[] => {
  return mockMovies;
};

export const getMovieById = (id: number): Movie | null => {
  return mockMovies.find(movie => movie.id === id) || null;
};

export const getFeaturedMovies = (count: number): Movie[] => {
  return [...mockMovies].sort((a, b) => b.rating - a.rating).slice(0, count);
};

export const getTrendingMovies = (count: number): Movie[] => {
  return [...mockMovies].sort(() => 0.5 - Math.random()).slice(0, count);
};

export const getRecentlyAddedMovies = (count: number): Movie[] => {
    return [...mockMovies].sort((a,b) => b.id - a.id).slice(0,count);
};

export const getRelatedMovies = (currentMovie: Movie, count: number): Movie[] => {
  const related = mockMovies
    .filter(movie =>
      movie.id !== currentMovie.id &&
      movie.genres.some(genre => currentMovie.genres.includes(genre))
    );
  
  // Shuffle the array to make it dynamic on each load
  for (let i = related.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [related[i], related[j]] = [related[j], related[i]];
  }

  return related.slice(0, count);
};
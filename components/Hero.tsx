
import React from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';

interface HeroProps {
    movie: Movie;
}

const StarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const PlayIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const Hero: React.FC<HeroProps> = ({ movie }) => {
    return (
        <div className="relative h-[60vh] md:h-[80vh] w-full text-white">
            <div className="absolute inset-0 bg-black">
                <img src={movie.coverUrl} alt={movie.title} className="w-full h-full object-cover opacity-40" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
            <div className="relative z-10 flex flex-col justify-end h-full container mx-auto px-4 pb-16 md:pb-24">
                <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 drop-shadow-lg">{movie.title}</h1>
                <p className="mt-4 max-w-2xl text-gray-300 drop-shadow-md">{movie.description}</p>
                <div className="mt-6 flex items-center space-x-6">
                    <div className="flex items-center">
                        <StarIcon />
                        <span className="ml-2 text-xl font-bold">{movie.rating}</span>
                    </div>
                    <span className="text-gray-400">{movie.duration}</span>
                    <span className="text-gray-400">{movie.genres.join(', ')}</span>
                    <span className="text-gray-400">{movie.languages.join(', ')}</span>
                </div>
                <div className="mt-8">
                    <Link
                        to={`/movie/${movie.id}`}
                        className="inline-flex items-center bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105"
                    >
                        <PlayIcon />
                        Watch Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Hero;

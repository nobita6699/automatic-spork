import React from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const StarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="group block bg-[#1e293b] rounded-lg overflow-hidden shadow-lg transition-transform transform hover:-translate-y-2 hover:shadow-cyan-500/20">
      <div className="relative">
        <img src={movie.posterUrl} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all"></div>
        <div className="absolute top-2 right-2 bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <StarIcon/>
            <span className="ml-1">{movie.rating}</span>
        </div>
        <div className="absolute bottom-2 left-2 bg-cyan-500/80 text-white text-xs font-semibold px-2 py-1 rounded">
          {movie.languages[0]}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-200 truncate group-hover:text-cyan-400">{movie.title}</h3>
        <div className="flex justify-between items-center text-sm text-gray-400 mt-2">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span className="border border-gray-600 px-2 py-0.5 rounded text-xs">{movie.type}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
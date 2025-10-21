import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Movie } from '../types';
import { getMovieById, getRelatedMovies } from '../services/movieService';
import MovieList from '../components/MovieList';

const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    </svg>
);

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const MovieDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [relatedMovies, setRelatedMovies] = useState<Movie[]>([]);
    const [activeServer, setActiveServer] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (id) {
            const fetchedMovie = getMovieById(parseInt(id, 10));
            setMovie(fetchedMovie);
            if (fetchedMovie) {
                setRelatedMovies(getRelatedMovies(fetchedMovie, 6));
                if(fetchedMovie.streamLinks.length > 0) {
                    setActiveServer(0);
                }
            }
        }
    }, [id]);

    if (!movie) {
        return <div className="text-center py-20 text-white">Movie not found.</div>;
    }

    return (
        <div className="container mx-auto px-4 pt-8">
            <div className="text-sm text-gray-400 mb-4">
                <Link to="/" className="hover:text-cyan-400">Home</Link> &gt; <span>{movie.type}</span> &gt; <span>{movie.title}</span>
            </div>
            
            <div className="bg-[#1e293b] p-4 rounded-lg shadow-xl">
                <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden flex justify-center items-center">
                    <img src={movie.coverUrl} alt={`Scene from ${movie.title}`} className="absolute inset-0 w-full h-full object-cover opacity-30" />
                    <div className="relative z-10 text-center">
                        <PlayIcon className="w-24 h-24 text-white/50" />
                        <p className="text-white mt-2">Now playing: {movie.streamLinks[activeServer]?.server || 'Server 1'}</p>
                    </div>
                </div>
                 <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-sm text-gray-300">If current server does not work, please try other servers below.</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        {movie.streamLinks.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveServer(index)}
                                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${activeServer === index ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-gray-300'}`}
                            >
                                {link.server}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 bg-[#1e293b] p-6 rounded-lg shadow-xl">
                 <div className="flex flex-col md:flex-row gap-8">
                    <img src={movie.posterUrl} alt={movie.title} className="w-full md:w-64 h-auto object-cover rounded-lg shadow-md border-4 border-slate-700 flex-shrink-0"/>
                    <div className="flex-grow">
                        <h1 className="text-4xl font-bold text-white">{movie.title}</h1>
                        <p className="text-gray-400 mt-4">{movie.description}</p>
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                           <div><span className="font-semibold text-gray-400">Type:</span> {movie.type}</div>
                           <div><span className="font-semibold text-gray-400">Country:</span> India</div>
                           <div><span className="font-semibold text-gray-400">Genre:</span> {movie.genres.join(', ')}</div>
                           <div><span className="font-semibold text-gray-400">Release:</span> {movie.year}</div>
                           <div><span className="font-semibold text-gray-400">Duration:</span> {movie.duration}</div>
                           <div><span className="font-semibold text-gray-400">Language:</span> {movie.languages.join(', ')}</div>
                           <div className="sm:col-span-2"><span className="font-semibold text-gray-400">IMDB:</span> {movie.rating}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-4">Download Now</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {movie.downloadLinks.map(dl => (
                        <div key={dl.quality} className="bg-[#1e293b] p-4 rounded-lg">
                            <h3 className="text-lg font-semibold text-cyan-400 mb-3">Download in {dl.quality}</h3>
                            <div className="space-y-2">
                                {dl.links.map(link => (
                                    <a key={link.mirror} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center bg-slate-700 hover:bg-slate-600 text-gray-300 font-semibold py-2 px-4 rounded-md transition-colors w-full">
                                        <DownloadIcon className="w-5 h-5 mr-3 text-cyan-400"/>
                                        Download in {dl.quality} - {link.mirror}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {relatedMovies.length > 0 && (
                <div className="mt-12">
                    <MovieList title="Related Posts" movies={relatedMovies} />
                </div>
            )}
        </div>
    );
};

export default MovieDetailPage;
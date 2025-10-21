import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Movie } from '../types';
import MovieCard from '../components/MovieCard';
import { getMovies } from '../services/movieService';

const CategoryPage: React.FC = () => {
    const { categoryName, genreName, languageName } = useParams();
    const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
    const [pageTitle, setPageTitle] = useState('');
    const location = useLocation();

    useEffect(() => {
        const allMovies = getMovies();
        let movies: Movie[] = [];
        let title = '';

        const filterKey = categoryName || genreName || languageName;
        const filterType = location.pathname.split('/')[1];

        if (filterKey) {
            const decodedKey = decodeURIComponent(filterKey).toLowerCase();
            title = decodedKey.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            
            if (filterType === 'category') {
                movies = allMovies.filter(m => m.type.toLowerCase().replace(' ', '-') === decodedKey || m.genres.some(g => g.toLowerCase().replace(' ', '-') === decodedKey));
            } else if (filterType === 'genre') {
                movies = allMovies.filter(m => m.genres.some(g => g.toLowerCase().replace(' ', '-') === decodedKey));
            } else if (filterType === 'language') {
                movies = allMovies.filter(m => m.languages.some(l => l.toLowerCase().replace(' ', '-') === decodedKey));
            }
        } else {
            movies = allMovies;
            title = 'All Movies';
        }

        setFilteredMovies(movies);
        setPageTitle(title);
    }, [categoryName, genreName, languageName, location.pathname]);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-white mb-6 border-l-4 border-cyan-400 pl-4">
                {pageTitle}
            </h1>
            {filteredMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {filteredMovies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-400">No movies found for this selection.</p>
            )}
        </div>
    );
};

export default CategoryPage;
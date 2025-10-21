
import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MovieList from '../components/MovieList';
import { Movie } from '../types';
import { getFeaturedMovies, getTrendingMovies, getRecentlyAddedMovies } from '../services/movieService';

const HomePage: React.FC = () => {
    const [featured, setFeatured] = useState<Movie | null>(null);
    const [trending, setTrending] = useState<Movie[]>([]);
    const [recent, setRecent] = useState<Movie[]>([]);

    useEffect(() => {
        const featuredMovies = getFeaturedMovies(1);
        if (featuredMovies.length > 0) {
            setFeatured(featuredMovies[0]);
        }
        setTrending(getTrendingMovies(12));
        setRecent(getRecentlyAddedMovies(18));
    }, []);

    if (!featured) {
        return <div className="flex justify-center items-center h-screen text-white">Loading...</div>;
    }

    return (
        <div>
            <Hero movie={featured} />
            <MovieList title="Trending" movies={trending} />
            <MovieList title="Recently Added" movies={recent} />
        </div>
    );
};

export default HomePage;

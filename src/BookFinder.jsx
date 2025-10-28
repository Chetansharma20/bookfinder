import React, { useState } from "react";

function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [numFound, setNumFound] = useState(0);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    yearFrom: "",
    yearTo: "",
    author: "",
    language: "eng"
  });
  const [showFilters, setShowFilters] = useState(false);

  const resultsPerPage = 15;

  const fetchBooks = async (searchQuery, pageNum, appliedFilters) => {
    setLoading(true);
    setError("");

    try {
      let url = `https://openlibrary.org/search.json?title=${encodeURIComponent(searchQuery)}&page=${pageNum}&limit=${resultsPerPage}`;
      
      if (appliedFilters.author) {
        url += `&author=${encodeURIComponent(appliedFilters.author)}`;
      }
      if (appliedFilters.language && appliedFilters.language !== "all") {
        url += `&language=${appliedFilters.language}`;
      }
      
      const res = await fetch(url);
      const data = await res.json();
      
      let filteredBooks = data.docs || [];
      
      // Client-side year filtering
      if (appliedFilters.yearFrom || appliedFilters.yearTo) {
        filteredBooks = filteredBooks.filter(book => {
          const year = book.first_publish_year;
          if (!year) return false;
          
          const fromYear = appliedFilters.yearFrom ? parseInt(appliedFilters.yearFrom) : 0;
          const toYear = appliedFilters.yearTo ? parseInt(appliedFilters.yearTo) : 9999;
          
          return year >= fromYear && year <= toYear;
        });
      }
      
      setBooks(filteredBooks);
      setNumFound(data.numFound || 0);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      setError("Please enter a book title");
      return;
    }
    setPage(1);
    fetchBooks(query, 1, filters);
  };

  const nextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    fetchBooks(query, newPage, filters);
  };

  const prevPage = () => {
    const newPage = page - 1;
    setPage(newPage);
    fetchBooks(query, newPage, filters);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      yearFrom: "",
      yearTo: "",
      author: "",
      language: "eng"
    });
  };

  const totalPages = Math.ceil(numFound / resultsPerPage);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', textAlign: 'center', color: '#374151', marginBottom: '0.5rem' }}>
          Hello Alex 👋
        </h2>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', color: '#312e81', marginBottom: '2rem' }}>
          Book Finder
        </h1>

        {/* Search Input */}
        <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', gap: '0', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              maxWidth: '28rem',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem 0 0 0.5rem',
              border: '2px solid #a5b4fc',
              outline: 'none',
              fontSize: '1.125rem'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '0.75rem 1.5rem',
              background: '#4f46e5',
              color: 'white',
              borderRadius: '0 0.5rem 0.5rem 0',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '1rem'
            }}
            onMouseOver={(e) => e.target.style.background = '#4338ca'}
            onMouseOut={(e) => e.target.style.background = '#4f46e5'}
          >
            Search
          </button>
        </form>

        {/* Filter Toggle Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              padding: '0.5rem 1rem',
              background: 'white',
              color: '#4f46e5',
              border: '2px solid #4f46e5',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.875rem'
            }}
            onMouseOver={(e) => e.target.style.background = '#eef2ff'}
            onMouseOut={(e) => e.target.style.background = 'white'}
          >
            {showFilters ? '▲ Hide Filters' : '▼ Show Filters'}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div style={{
            background: 'white',
            borderRadius: '0.5rem',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                  Author
                </label>
                <input
                  type="text"
                  placeholder="Author name"
                  value={filters.author}
                  onChange={(e) => handleFilterChange('author', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                  Year From
                </label>
                <input
                  type="number"
                  placeholder="e.g., 1900"
                  value={filters.yearFrom}
                  onChange={(e) => handleFilterChange('yearFrom', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                  Year To
                </label>
                <input
                  type="number"
                  placeholder="e.g., 2024"
                  value={filters.yearTo}
                  onChange={(e) => handleFilterChange('yearTo', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                  Language
                </label>
                <select
                  value={filters.language}
                  onChange={(e) => handleFilterChange('language', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    background: 'white'
                  }}
                >
                  <option value="all">All Languages</option>
                  <option value="eng">English</option>
                  <option value="spa">Spanish</option>
                  <option value="fre">French</option>
                  <option value="ger">German</option>
                  <option value="ita">Italian</option>
                  <option value="por">Portuguese</option>
                  <option value="rus">Russian</option>
                  <option value="jpn">Japanese</option>
                  <option value="chi">Chinese</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={clearFilters}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#e5e7eb',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.875rem'
                }}
                onMouseOver={(e) => e.target.style.background = '#d1d5db'}
                onMouseOut={(e) => e.target.style.background = '#e5e7eb'}
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Active Filters Display */}
        {(filters.author || filters.yearFrom || filters.yearTo || (filters.language && filters.language !== "all")) && (
          <div style={{ marginBottom: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
            {filters.author && (
              <span style={{
                background: '#dbeafe',
                color: '#1e40af',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                Author: {filters.author}
              </span>
            )}
            {filters.yearFrom && (
              <span style={{
                background: '#dbeafe',
                color: '#1e40af',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                From: {filters.yearFrom}
              </span>
            )}
            {filters.yearTo && (
              <span style={{
                background: '#dbeafe',
                color: '#1e40af',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                To: {filters.yearTo}
              </span>
            )}
            {filters.language && filters.language !== "all" && (
              <span style={{
                background: '#dbeafe',
                color: '#1e40af',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                Language: {filters.language.toUpperCase()}
              </span>
            )}
          </div>
        )}

        {/* Results Count */}
        {numFound > 0 && (
          <p style={{ textAlign: 'center', color: '#4b5563', marginBottom: '1rem' }}>
            Found {numFound.toLocaleString()} results
          </p>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', margin: '3rem 0' }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              border: '4px solid #4f46e5',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <p style={{ textAlign: 'center', color: '#dc2626', marginBottom: '1rem', fontWeight: '600' }}>
            {error}
          </p>
        )}

        {/* Books Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {books.map((book, i) => {
            const cover = book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/150x200?text=No+Cover";
            return (
              <div
                key={`${book.key}-${i}`}
                style={{
                  background: 'white',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  overflow: 'hidden',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 10px 15px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                }}
              >
                <img
                  src={cover}
                  alt={book.title}
                  style={{ width: '100%', height: '16rem', objectFit: 'cover' }}
                />
                <div style={{ padding: '1rem' }}>
                  <h3 style={{
                    fontWeight: 'bold',
                    fontSize: '1.125rem',
                    color: '#1f2937',
                    marginBottom: '0.5rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {book.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '0.25rem' }}>
                    {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    First Published: {book.first_publish_year || "N/A"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {!loading && books.length === 0 && query && (
          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '1.125rem', marginTop: '2rem' }}>
            No books found.
          </p>
        )}

        {/* Pagination */}
        {books.length > 0 && !loading && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
              onClick={prevPage}
              disabled={page === 1}
              style={{
                padding: '0.5rem 1.5rem',
                border: '2px solid #4f46e5',
                color: '#4f46e5',
                borderRadius: '0.5rem',
                background: 'white',
                cursor: page === 1 ? 'not-allowed' : 'pointer',
                opacity: page === 1 ? 0.5 : 1,
                fontWeight: '600'
              }}
              onMouseOver={(e) => {
                if (page !== 1) e.target.style.background = '#eef2ff';
              }}
              onMouseOut={(e) => {
                if (page !== 1) e.target.style.background = 'white';
              }}
            >
              Previous
            </button>
            <span style={{ color: '#374151', fontWeight: '500' }}>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={nextPage}
              disabled={page >= totalPages}
              style={{
                padding: '0.5rem 1.5rem',
                border: '2px solid #4f46e5',
                color: '#4f46e5',
                borderRadius: '0.5rem',
                background: 'white',
                cursor: page >= totalPages ? 'not-allowed' : 'pointer',
                opacity: page >= totalPages ? 0.5 : 1,
                fontWeight: '600'
              }}
              onMouseOver={(e) => {
                if (page < totalPages) e.target.style.background = '#eef2ff';
              }}
              onMouseOut={(e) => {
                if (page < totalPages) e.target.style.background = 'white';
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default BookFinder; 
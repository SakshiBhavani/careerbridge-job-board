import { useEffect, useState } from "react";

const SearchBar = ({ initialSearch = "", initialLocation = "", onSearch, compact = false }) => {
  const [search, setSearch] = useState(initialSearch);
  const [location, setLocation] = useState(initialLocation);

  useEffect(() => {
    setSearch(initialSearch);
    setLocation(initialLocation);
  }, [initialLocation, initialSearch]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch({
      search: search.trim(),
      location: location.trim()
    });
  };

  return (
    <form className={`search-bar ${compact ? "search-bar-compact" : ""}`} onSubmit={handleSubmit}>
      <label>
        <span>Job title or keyword</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="React Developer, Product Designer"
        />
      </label>
      <label>
        <span>Location</span>
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Remote, Bengaluru, Mumbai"
        />
      </label>
      <button type="submit" className="button button-primary">
        Search Jobs
      </button>
    </form>
  );
};

export default SearchBar;

import React, { useState, useEffect, memo } from "react";
import type { ChangeEvent } from "react";
import { FiSearch } from "react-icons/fi";
import useDebounce from "../../hooks/useDebounce";
import styles from "./SearchInput.module.css";
import utils from "../../styles/utils.module.css";

interface SearchInputProps {
  onSearch: (term: string) => void;
  placeholder?: string;
  delay?: number; // let it be configurable, defaults to 150
}

function SearchInput({
  delay = 150,
  placeholder = "Search",
  onSearch,
}: SearchInputProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedQuery = useDebounce(searchTerm, delay);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [onSearch, debouncedQuery]);

  const onSearchTermChange = async (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.currentTarget.value);
  };

  return (
    <form className={styles.searchInputWrapper}>
      <div className={styles.searchInputInner}>
        <FiSearch className={styles.searchIcon} aria-hidden="true" />
        <label className={utils.visuallyHidden} htmlFor="search">
          Search
        </label>
        <input
          className={styles.searchInput}
          id="search"
          name="search"
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={onSearchTermChange}
        />
      </div>
    </form>
  );
}

SearchInput.displayName = "SearchInput";

export default memo(SearchInput);

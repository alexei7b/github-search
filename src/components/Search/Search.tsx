import { ReactComponent as SearchIcon } from 'assets/icon-search.svg';
import { useRef } from 'react';
import { Button } from 'components/Button';
import styles from './Search.module.scss';

interface SearchProps {
  hasError: boolean,
  onSubmit: (text: string) => void
}

export const Search = ({ hasError, onSubmit }: SearchProps) => {

  const searchRef = useRef<HTMLInputElement | null>(null);
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log(searchRef.current?.value);

    const text = searchRef.current ? searchRef.current.value : '';

    if (text.trim()) {
      onSubmit(text);

      if (searchRef.current) {
        searchRef.current.value = '';
      }
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.search} >
        <label htmlFor="search" className={styles.label}></label>
        <input
          ref={searchRef}
          type="text"
          className={styles.textField}
          id="search"
          name="username"
          placeholder='Search GitHub username...'
        />
        {hasError && (
          <div className={styles.error}>
            No result
          </div>
        )}
        <Button>Search</Button>
      </div>
    </form>
  );
}

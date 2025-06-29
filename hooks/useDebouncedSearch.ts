import { useCallback, useEffect } from "react";
import { debounce } from "lodash";

const useDebouncedSearch = (
  searchFn: (query: string) => void,
  delay: number = 500
) => {
  // Memoize the debounced function to prevent recreation on every render
  const debouncedFn = useCallback(
    debounce((query: string) => {
      if (query.trim()) {
        searchFn(query);
      }
    }, delay),
    [searchFn, delay]
  );

  // Cleanup the debounce on unmount
  useEffect(() => {
    return () => {
      debouncedFn.cancel();
    };
  }, [debouncedFn]);

  return {
    debouncedSearch: debouncedFn,
    cancel: debouncedFn.cancel,
  };
};

export default useDebouncedSearch;
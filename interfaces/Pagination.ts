export interface IPagination<T> {
  meta: {
    total: number;
    currentPage: number;
    firstPage: number;
    firstPageUrl: string;
    lastPage: number;
    lastPageUrl: string;
    nextPageUrl: string | null;
    perPage: number;
    previousPageUrl: string | null;
  };
  data: T[]
}

export interface IStats {
  [key:string]: string
}
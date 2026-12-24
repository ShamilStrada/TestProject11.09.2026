import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
const token = import.meta.env.VITE_TMDB_TOKEN;
const ACCOUNT_ID = 22187086;

interface toggleArgs {
  movie: Movie;
  AddorDelete: boolean;
}

interface Movie {
  id: number;
  title: string;
}

export const favouriteApi = createApi({
  reducerPath: 'favouriteApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `https://api.themoviedb.org/3/account/${ACCOUNT_ID}/`,
    prepareHeaders: (headers) => {
      (headers.set('accept', 'application/json'),
        headers.set('content-type', 'application/json'),
        headers.set('Authorization', `Bearer ${token}`));
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getFavourites: builder.query<Movie[], void>({
      query: () => 'favorite/movies?language=ru-RU',
      transformResponse: (response: { results: Movie[] }) => response.results ?? [],
    }),
    toggleFavourite: builder.mutation<unknown, toggleArgs>({
      query: ({ movie, AddorDelete }) => ({
        url: 'favorite',
        method: 'POST',
        body: {
          media_type: 'movie',
          media_id: movie.id,
          favorite: AddorDelete,
        },
      }),
      async onQueryStarted({ AddorDelete, movie }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
        favouriteApi.util.updateQueryData('getFavourites', undefined,(draft)=>{
            const filtered = draft. filter()
        })
        )
      },
    }),
  }),
});
//Ctrl + space =подсказка

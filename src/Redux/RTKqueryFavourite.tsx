import { Box, Button, duration } from '@mui/material';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import toast from 'react-hot-toast';
const token = import.meta.env.VITE_TMDB_TOKEN;
const ACCOUNT_ID = 22187086;

interface toggleArgs {
  idFilm: number;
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
    getFavourites: builder.query<number[], void>({
      query: () => 'favorite/movies?language=ru-RU',
      transformResponse: (response: { results: { id: number }[] }) => {
        console.log('Ответ GET', response);
        return response.results?.map((i) => i.id) ?? []; //Не забудь добавить return после добавления второго действия
      },
    }),
    toggleFavourite: builder.mutation<unknown, toggleArgs>({
      query: ({ idFilm, AddorDelete }) => ({
        url: 'favorite',
        method: 'POST',
        body: {
          media_type: 'movie',
          media_id: idFilm,
          favorite: AddorDelete,
        },
      }),
      async onQueryStarted({ AddorDelete, idFilm }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          favouriteApi.util.updateQueryData('getFavourites', undefined, (draft) => {
            const filtered = draft.filter((item) => item !== idFilm);
            return AddorDelete ? [idFilm, ...filtered] : filtered;
          })
        );
        try {
          const results = (await queryFulfilled).data; //queryFulfilled — это встроенный промис (обещание) от RTK Query, который «следит» за сетевым запросом и сообщает, когда сервер ответил успехом или ошибкой.
          console.log('Ответ POST', results);
          if (AddorDelete) {
            toast.success('Фильм успешно добавлен');
          } else {
            toast(
              (t) => (
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <span>Вы удалили фильм</span>
                  <Button
                    size='medium'
                    onClick={() => {
                      toast.dismiss(t.id);
                      dispatch(
                        favouriteApi.endpoints.toggleFavourite.initiate({ idFilm, AddorDelete: true })
                      );
                    }}
                  >
                    Отменить
                  </Button>
                </Box>
              ),
              { duration: 5000 }
            );
          }
        } catch (error) {
          toast.error('Произошла ошибка');
          patchResult.undo();
        }
      },
    }),
  }),
});
export const { useGetFavouritesQuery, useToggleFavouriteMutation } = favouriteApi;
//Ctrl + space =подсказка
//Копия закэшированных данных

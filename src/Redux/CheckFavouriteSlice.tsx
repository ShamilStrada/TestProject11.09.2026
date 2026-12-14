import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit';
const token = import.meta.env.VITE_TMDB_TOKEN;
//1 есть общий стор с данными об лайкнутых избранных
//2 перед каждым обновлением, мы выгружаем с локал стора все эти данные
//3 когда лайкаем сначала запрос на сервер-->мгновенное изменение на лайк-->запрос с сервера(подписка на обновления)-->
//4 -->если изменилось то пушим в стор-->сверяем значение со стором
//
export const fetchFavourite = createAsyncThunk('favourite/fetchall', async (_, { rejectWithValue }) => {
  const res = await fetch('https://api.themoviedb.org/3/account/${22187086}/favorite/movies');
  return res.json();
});
export const createPost = createAsyncThunk(
  'favourite/toggleFavourite',
  async (
    { idFilm, AddorDelete }: { idFilm: boolean; AddorDelete: boolean },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const res = await fetch('https://api.themoviedb.org/3/account/${22187086}/favorite/movies', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json', //не хватало этого контента
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(
          { media_type: 'movie', media_id: idFilm, favorite: AddorDelete } //а здесь была ошибка с понятием Json, и кавычками
          // `{ "media_type": "movie", "media_id": 1204680, "favorite": true }`,
        ),
      });
      if (!res.ok) {
        throw new Error('Ошибка при обновлении избранного');
      }
      dispatch(fetchFavourite());
      return { idFilm, AddorDelete };
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

interface Film{
    id: number;
    title:string;
    poster_path:string;
}

interface Props {
  favouriteItems: Film[];
  loading: boolean;
  error: null | string;
}
const initialState: Props = {
  favouriteItems: [],
  loading: false,
  error: null,
};
const Favourite = createSlice({
  name: 'favourite',
  initialState,
  reducers: {
    clickButton: (state) => {
      state.favourite = !state.favourite;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourite.fulfilled, (state, action: PayloadAction) => {
        state.favouriteItems = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action: PayloadAction) => {
        state.favouriteItems.push(action.payload);
      });
  },
});

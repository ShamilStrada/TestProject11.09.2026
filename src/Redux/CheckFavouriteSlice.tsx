import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit';
const token = import.meta.env.VITE_TMDB_TOKEN;
const ACCOUNT_ID = 22187086;
//1 есть общий стор с данными об лайкнутых избранных
//2 перед каждым обновлением, мы выгружаем с локал стора все эти данные
//3 когда лайкаем сначала запрос на сервер-->мгновенное изменение на лайк-->запрос с сервера(подписка на обновления)-->
//4 -->если изменилось то пушим в стор-->сверяем значение со стором

//Запрос на сервер, обновление списка
interface toggleArgs {
  idFilm: number;
  AddorDelete: boolean;
}
export const fetchFavourite = createAsyncThunk<number[], void, { rejectValue: string }>(
  'favourite/fetchall',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://api.themoviedb.org/3/account/${ACCOUNT_ID}/favorite/movies`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json', //не хватало этого контента
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        throw new Error('Ошибка пизданулась');
      }
      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'No name error');
    }
  }
);
// Добавление/удаление из избранных
export const createPost = createAsyncThunk<
  toggleArgs, //1. Что вернет при успехе
  toggleArgs, //2. Что принимает на вход
  { rejectValue: string } //3. Тип ошибки для rejectWithValue
>('favourite/toggleFavourite', async ({ idFilm, AddorDelete }, { dispatch, rejectWithValue }) => {
  try {
    const res = await fetch(`https://api.themoviedb.org/3/account/${ACCOUNT_ID}/favorite/movies`, {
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
    return rejectWithValue(err instanceof Error ? err.message : 'No name error');
  }
});

interface Film {
  id: number;
  title: string;
  poster_path: string;
  ////Остальные данные
}

interface Props {
  favouriteItemsID: number[];
  favouriteItemsIDpending: number[];
  loading: boolean;
  error: null | string;
}
const initialState: Props = {
  favouriteItemsID: [],
  favouriteItemsIDpending: [],
  loading: false,
  error: null,
};
const Favourite = createSlice({
  name: 'favourite',
  initialState,
  reducers: {
    clickButton: (state) => {
      // state.favourite = !state.favourite;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourite.fulfilled, (state, action) => {
        state.favouriteItemsID = action.payload ?? [];
      })
      .addCase(fetchFavourite.pending, (state) => {
        state.error = null;
        state.loading = true;
      })
      .addCase(fetchFavourite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Не удалось обновить список избранных';
      })
      .addCase(createPost.pending, (state, action) => {
        state.error = null;
        const { idFilm, AddorDelete } = action.meta.arg;
        if (!state.favouriteItemsIDpending.includes(idFilm)) {
          state.favouriteItemsIDpending.push(idFilm);
        }
        if (AddorDelete) {
          if (!state.favouriteItemsID.includes(idFilm)) {
            state.favouriteItemsID.push(idFilm);
          } else {
            state.favouriteItemsID = state.favouriteItemsID;
          }
        }
      })
      .addCase(createPost.fulfilled, (state, action) => {
        const { idFilm } = action.meta.arg;
        state.favouriteItemsIDpending = state.favouriteItemsIDpending.filter((a) => a !== idFilm);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.error = action.payload ?? 'Не удалось загрузить данные';
        const { idFilm, AddorDelete } = action.meta.arg;
        state.favouriteItemsIDpending = state.favouriteItemsIDpending.filter((a) => a !== idFilm);
        if (AddorDelete) {
          state.favouriteItemsID = state.favouriteItemsID.filter((a) => a !== idFilm);
        } else {
          if (!state.favouriteItemsID.includes(idFilm)) {
            state.favouriteItemsID.push(idFilm);
          }
        }
      });
  },
});
export default Favourite.reducer;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit';
const token = import.meta.env.VITE_TMDB_TOKEN;
const ACCOUNT_ID=22187086;
//1 есть общий стор с данными об лайкнутых избранных
//2 перед каждым обновлением, мы выгружаем с локал стора все эти данные
//3 когда лайкаем сначала запрос на сервер-->мгновенное изменение на лайк-->запрос с сервера(подписка на обновления)-->
//4 -->если изменилось то пушим в стор-->сверяем значение со стором

//Запрос на сервер, обновление списка
export const fetchFavourite = createAsyncThunk<{rejectWithValue:string}>('favourite/fetchall', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch(`https://api.themoviedb.org/3/account/${ACCOUNT_ID}/favorite/movies`,{
      method:'GET',
      headers:{
          accept: 'application/json',
          'content-type': 'application/json', //не хватало этого контента
          Authorization: `Bearer ${token}`,
        }
    })
  if (!res.ok){
    throw new Error('Ошибка пизданулась')
  }
  return res.json()

  }
  catch{}
  });
// Добавление/удаление из избранных
export const createPost = createAsyncThunk(
  'favourite/toggleFavourite',
  async (
    { idFilm, AddorDelete }: { idFilm: number; AddorDelete: boolean },
    { dispatch, rejectWithValue }
  ) => {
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
      // state.favourite = !state.favourite;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourite.fulfilled, (state, action) => {
        state.favouriteItems = action.payload??[];
      })
      .addCase(fetchFavourite.pending, (state, action: PayloadAction) => {
        state.error=null;
        state.loading= true;
      })
      .addCase(fetchFavourite.rejected, (state,action)=>{
        state.loading=false
        state.error=action.payload?? 'Не удалось обновить список избранных'
      })
      
  },
});

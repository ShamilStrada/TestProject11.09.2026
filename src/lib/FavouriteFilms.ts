import { useMemo } from 'react';
const token = import.meta.env.VITE_TMDB_TOKEN;
interface Fetch {
  idFilm?: number; //фильма
  url: string; //адрес для поиска
  method?: 'GET' | 'POST';
  myId?: number;
}
// const Set1: Fetch = {
//   id: 1,
//   url: "",
// };
export async function FavouriteFilm({ url }: Fetch) {
  
  try {
    const res = await fetch(`https://api.themoviedb.org/3` + url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${token}`,
      }, //ключ где то надо хранить, лучше в локал стораже, либо на бэкэнде
    });

    if (!res.ok) {
      const errordata = await res.json().catch(() => null);
      //"если не получилось распарсить тело ответа как JSON — просто считай, что там null, не крашься"
      console.error(`Ошибка от сервера, ${errordata}`);
      throw new Error(`Ошибка сервера: ${res.status}`);
    }
    const data = await res.json();
    console.log(data);
    return data;
  } catch (err) {
    console.error(err instanceof Error ? err.message : 'Неизвестная ошибка');
    return []; //в случае если будет ошибка
  }
}

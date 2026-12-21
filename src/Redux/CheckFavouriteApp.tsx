import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useAppDispatch, useAppSelector } from './hook';
import { createPost } from './CheckFavouriteSlice';

export const FavouriteHeart = ({ id }: { id: number }) => {
  const dispatch = useAppDispatch();
  const favouriteIds = useAppSelector((state) => state.favourite.favouriteItemsID);
  const pendingIds = useAppSelector((state) => state.favourite.favouriteItemsIDpending);
  const isFavourite = favouriteIds.includes(id);
  const isPending = pendingIds.includes(id);
  const handleClick = () => {
    if (isPending) return;
    dispatch(createPost({ idFilm: id, AddorDelete: !isFavourite }));
  };
  return (
    <IconButton onClick={handleClick} disabled={isPending}>
      <FavoriteIcon sx={{ color: isFavourite ? 'red' : 'gray' }}></FavoriteIcon>
    </IconButton>
  );
};

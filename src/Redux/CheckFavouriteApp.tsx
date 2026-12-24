import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useAppDispatch, useAppSelector } from './hook';
import { createPost } from './CheckFavouriteSlice';
import { StyledHeart } from '../styled.tsx/styledHeart';
import { FavoriteBorder } from '@mui/icons-material';

export const FavouriteHeart = ({ id }: { id: number }) => {
  const dispatch = useAppDispatch(); //вызов функции из state
  const favouriteIds = useAppSelector((state) => state.favourite.favouriteItemsID); //достать объект из state
  const pendingIds = useAppSelector((state) => state.favourite.favouriteItemsIDpending);
  const isFavourite = favouriteIds.includes(id);
  const isPending = pendingIds.includes(id);
  const handleClick = () => {
    if (isPending) return;
    dispatch(createPost({ idFilm: id, AddorDelete: !isFavourite }));
  };
  return (
    <>
      <StyledHeart
        onClick={handleClick}
        disabled={isPending}
        sx={{ color: isFavourite ? 'rgb(213, 7, 7)' : 'rgb(244, 9, 122)' }}
      >
        {isFavourite ? (
          <FavoriteIcon className='heart-active-icon'></FavoriteIcon>
        ) : (
          <FavoriteBorder></FavoriteBorder>
        )}
      </StyledHeart>
    </>
  );
};

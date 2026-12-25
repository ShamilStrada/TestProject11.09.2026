import { StyledHeart } from '../styled.tsx/styledHeart';
import { FavoriteBorder } from '@mui/icons-material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useGetFavouritesQuery, useToggleFavouriteMutation } from './RTKqueryFavourite';
import { HeartBroken } from '@mui/icons-material';

export const FavouriteHeartV2 = ({ id }: { id: number }) => {
  const { data: favouriteIds = [] } = useGetFavouritesQuery();
  const [toggleFavourite, { isLoading: isPending }] = useToggleFavouriteMutation();
  const isFavourite = favouriteIds.includes(id);
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation;
    if (isPending) return;
    toggleFavourite({ idFilm: id, AddorDelete: !isFavourite });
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
          <HeartBroken></HeartBroken>
        )}
      </StyledHeart>
    </>
  );
};

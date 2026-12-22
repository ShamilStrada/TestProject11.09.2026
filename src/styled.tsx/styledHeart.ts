import { keyframes, styled } from '@mui/material/styles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { IconButton } from '@mui/material';

const heartPop = keyframes`
 0% { transform: scale(1); }
  45% { transform: scale(1.6); }
  75% { transform: scale(0.95); }
  100% { transform: scale(1); }
`;
export const StyledHeart = styled(IconButton)({
  transition: 'transform 0.15s ease, color 0.2s ease',
  '&:hover': {
    //Забыл здесь двоеточие после &
    transform: 'scale(1.15)',
    backgroundColor: ' rgba(149, 6, 6, 0.05)',
  },
  '&.Mui-disabled': {
    // color: 'rgb(255, 46, 85)',
    // opacity: 0.75,
  },
  '& .heart-active-icon': {
    //Забыл здесь пробел после &
    // color: 'rgb(201, 6, 42)',
    animation: `${heartPop} 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)`,
  },
});

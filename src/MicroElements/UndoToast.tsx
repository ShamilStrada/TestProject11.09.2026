import { Button, Box } from '@mui/material';
import toast from 'react-hot-toast';

export const UndoToast = () => {
const Timer=()=>{
    setTimeout
}

  return toast((t) => (
    <Box>
      <span>Вы удалили фильм!</span>
      <Button size='medium' onClick={()=>toast.dismiss(t.id)}>Отменить</Button>
    </Box>
  ),{duration:5000});
};

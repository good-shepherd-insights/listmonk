import { Theme, useMediaQuery } from '@mui/material';

// On a phone there is no room beside the e-mail, so the panel goes below it.
export function useInspectorBelow() {
  return useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
}

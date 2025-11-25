import { createSlice } from '@reduxjs/toolkit';

const headerSlice = createSlice({
  name: 'header',
  initialState: {
    title: 'Dashboard',
    showBackButton: false,
    backButtonLink: '/'
  },
  reducers: {
    setTitle: (state, action) => {
      state.title = action.payload;
    },
    setHeaderConfig: (state, action) => {
      const { title, showBackButton = false, backButtonLink = '/' } = action.payload;
      state.title = title;
      state.showBackButton = showBackButton;
      state.backButtonLink = backButtonLink;
    }
  }
});

export const { setTitle, setHeaderConfig } = headerSlice.actions;
export default headerSlice.reducer;
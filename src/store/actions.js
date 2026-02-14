import * as types from './actionTypes';

export const setUser = (payload) => ({
  type: types.SET_USER,
  payload,
});

export const setPosts = (posts) => ({
  type: types.SET_POSTS,
  payload: posts,
});

export const setTheme = (mode) => ({
  type: types.SET_THEME,
  payload: mode,
});

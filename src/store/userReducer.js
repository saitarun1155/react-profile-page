const initialState = {
  user: {
    name: "Sai Tarun Venkumahanti",
    bio: "A passionate React developer.",
    location: "Hyderabad, Telangana, India",
    email: "saitarun897@gmail.com",
    avatarUrl: "https://i.imgur.com/MK3eW3As.jpg",
    skills: ["React", "JavaScript", "CSS", "Responsive Design"],
    projects: [
      { title: "Portfolio Site", link: "https://example.com" },
      { title: "Open Source Lib", link: "https://example.com" },
    ],
    posts: [
      {
        title: "Refreshing My Personal Website",
        excerpt:
          "The motivations behind redesigning my website and an explanation of some of the main features I introduced.",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
      },
      {
        title: "Using Netlify CMS",
        excerpt:
          "How I integrated a lightweight CMS for quick content management and publishing.",
        image:
          "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=60",
      },
      {
        title: "From Idea to App Store",
        excerpt:
          "A short case study on building and shipping an iOS app with React Native.",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
      },
    ],
  },
  theme: "dark",
};

import * as types from './actionTypes';

// Plain Redux reducer with simple actions
export default function userReducer(state = initialState, action) {
  switch (action.type) {
    case types.SET_USER:
      return { ...state, user: { ...state.user, ...action.payload } };
    case types.SET_POSTS:
      return { ...state, user: { ...state.user, posts: action.payload } };
    case types.SET_THEME:
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

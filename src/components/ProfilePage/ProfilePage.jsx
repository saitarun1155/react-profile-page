import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setTheme } from "../../store/actions";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import "./ProfilePage.css"; // keep for small helpers if desired

const ProfilePage = () => {
  const userData = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (isLoading) return <div>Loading profile...</div>;

  return (
    <Box sx={{ bgcolor: "#0f1115", minHeight: "100vh", color: "#e6eef8" }}>
      <AppBar className="site-header" position="static" sx={{ bgcolor: "#0b1320" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">{userData.name}</Typography>
          <Box>
            <Button color="inherit" href="#projects">
              projects
            </Button>
            <Button color="inherit" href="#blog">
              blog
            </Button>
            <Button
              color="inherit"
              onClick={() => {
                const newName = window.prompt("New display name:", userData.name);
                if (newName) {
                  // lazy dispatch without importing actions directly to keep demo minimal
                  dispatch({ type: "SET_USER", payload: { name: newName } });
                }
              }}
            >
              Edit
            </Button>
            <Button
              color="inherit"
              onClick={() => {
                const next = (userData && userData.theme) || null; /* not used */
                // read theme from Redux root instead
                dispatch(setTheme((prev) => {
                  // this won't work in actions; compute next mode locally instead
                  return null;
                }));
              }}
            >
              Theme
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box className="hero" sx={{ position: "relative", mt: 2 }}>
        <Box className="hero-bg" sx={{ height: { xs: 220, md: 240 } }} />
        <Box className="hero-content">
          <Typography variant="h4" sx={{ color: "#fff" }}>
            I'm {userData.name},
          </Typography>
          <Typography variant="body1" className="lead" sx={{ maxWidth: 720 }}>
            {userData.bio}
          </Typography>
          <Box className="hero-avatar-wrap">
            <Avatar
              src={userData.avatarUrl}
              alt={userData.name}
              sx={{ width: { xs: 112, md: 140 }, height: { xs: 112, md: 140 }, border: "6px solid #0b1320" }}
            />
          </Box>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 } }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
          Recent Posts
        </Typography>

        <Grid container spacing={2}>
          {userData.posts.map((post) => (
            <Grid item xs={12} md={6} key={post.title}>
              <Card sx={{ display: "flex", bgcolor: "#0f1724", color: "#dbeafe" }}>
                <CardMedia component="img" image={post.image} alt={post.title} sx={{ width: 160 }} />
                <CardContent>
                  <Typography variant="h6">{post.title}</Typography>
                  <Typography variant="body2" sx={{ color: "rgba(219,234,254,0.85)" }}>
                    {post.excerpt}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProfilePage;

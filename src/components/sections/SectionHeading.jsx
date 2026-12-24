import { Stack, Typography } from "@mui/material";

export default function SectionHeading({ index, children }) {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      alignItems="baseline"
      sx={{ mb: "clamp(16px, 2vw, 24px)", minWidth: 0 }}
    >
      <Typography
        component="span"
        variant="overline"
        sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".12em" }}
      >
        {index}
      </Typography>
      <Typography
        component="h2"
        variant="h5"
        sx={{ minWidth: 0, fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)" }}
      >
        {children}
      </Typography>
    </Stack>
  );
}

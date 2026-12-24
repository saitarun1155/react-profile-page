import { Box, Paper, Stack, Typography } from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

export default function ProfileSummary({ summary }) {
  return (
    <Paper
      id="summary"
      component="section"
      elevation={0}
      sx={{
        p: "clamp(20px, 3.2vw, 48px)",
        scrollMarginTop: 24,
        overflow: "hidden",
        position: "relative",
        color: "#fff",
        background:
          "linear-gradient(118deg, #5149d8 0%, #655df0 54%, #8277ff 100%)",
        boxShadow: "0 20px 46px rgba(81, 73, 216, .2)",
        "&::after": {
          content: '""',
          position: "absolute",
          width: 310,
          height: 310,
          right: -130,
          bottom: -210,
          border: "1px solid rgba(255,255,255,.18)",
          borderRadius: "50%",
          boxShadow:
            "0 0 0 34px rgba(255,255,255,.045), 0 0 0 70px rgba(255,255,255,.035)",
          pointerEvents: "none",
        },
      }}
    >
      <Stack spacing={2.5} sx={{ position: "relative", zIndex: 1 }}>
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            spacing={0.75}
            sx={{ color: "#dedcff", mb: 1.25 }}
          >
            <AutoAwesomeRoundedIcon sx={{ fontSize: 17 }} />
            <Typography
              variant="overline"
              sx={{ letterSpacing: ".16em", fontWeight: 700 }}
            >
              PROFILE / 01
            </Typography>
          </Stack>
          <Typography
            component="p"
            variant="h4"
            sx={{
              mb: 1.5,
              maxWidth: 760,
              fontSize: "clamp(1.55rem, 1.15rem + 1.6vw, 2.35rem)",
              lineHeight: 1.2,
            }}
          >
            Building interfaces that feel as good as they work.
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,.82)",
              fontSize: "clamp(0.98rem, 0.92rem + 0.2vw, 1.1rem)",
              lineHeight: 1.8,
              maxWidth: 900,
              overflowWrap: "anywhere",
            }}
          >
            {summary}
          </Typography>
        </Box>
        <Stack
          direction={{ xs: "column", md: "row" }}
          useFlexGap
          flexWrap="wrap"
          gap={1}
          sx={{ alignItems: { xs: "stretch", md: "flex-start" } }}
          aria-label="Career highlights"
        >
          {[
            ["20+", "features shipped"],
            ["40%", "faster page loads"],
            ["7", "developers mentored"],
          ].map(([value, label]) => (
            <Box
              key={label}
              sx={{
                flex: { xs: "1 1 auto", md: "0 1 auto" },
                minWidth: 0,
                width: { xs: "100%", md: "auto" },
                minHeight: { xs: 62, md: 70 },
                display: "flex",
                alignItems: "center",
                gap: { xs: 1.75, sm: 1.5 },
                px: { xs: 1.75, sm: 2 },
                py: 1,
                borderRadius: 2,
                bgcolor: "rgba(34, 30, 119, .2)",
                border: "1px solid rgba(255,255,255,.2)",
                borderLeft: "3px solid rgba(255,255,255,.75)",
                transition: "transform 160ms ease, background-color 160ms ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  bgcolor: "rgba(34, 30, 119, .28)",
                },
                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",
                },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  flexShrink: 0,
                  fontWeight: 800,
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {value}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,.88)",
                  minWidth: 0,
                  maxWidth: { sm: 150 },
                  overflowWrap: "anywhere",
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
}

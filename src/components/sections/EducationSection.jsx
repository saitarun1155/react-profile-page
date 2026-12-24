import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import SectionHeading from "./SectionHeading.jsx";

export default function EducationSection({ education }) {
  return (
    <Paper
      id="education"
      component="section"
      variant="outlined"
      sx={{ p: "clamp(18px, 2.2vw, 32px)", scrollMarginTop: 16, minWidth: 0 }}
    >
      <SectionHeading index="07">Education</SectionHeading>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: 1.5,
        }}
      >
        {education.map((item) => (
          <Box
            component="article"
            key={item.qualification}
            sx={{
              minWidth: 0,
              p: 2,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              border: "1px solid #e9ecf2",
              borderRadius: 2.5,
              bgcolor: "#fbfbfe",
              transition: "border-color 160ms ease, box-shadow 160ms ease",
              "&:hover": {
                borderColor: "#c8c4fb",
                boxShadow: "0 8px 22px rgba(27,39,67,.07)",
              },
              "@media (prefers-reduced-motion: reduce)": { transition: "none" },
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              spacing={1}
              sx={{ mb: 1.5, minHeight: 38 }}
            >
              <Box
                sx={{
                  flexShrink: 0,
                  width: 38,
                  height: 38,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: "#f1f0ff",
                  color: "primary.main",
                }}
              >
                <SchoolOutlinedIcon fontSize="small" />
              </Box>
              <Typography
                variant="caption"
                sx={{
                  flexShrink: 0,
                  px: 1.1,
                  py: 0.55,
                  borderRadius: 99,
                  bgcolor: "#f0f2f7",
                  color: "text.secondary",
                  fontWeight: 700,
                }}
              >
                {item.period}
              </Typography>
            </Stack>
            <Typography
              component="h3"
              variant="subtitle1"
              sx={{
                minHeight: { sm: 52 },
                fontWeight: 700,
                lineHeight: 1.45,
                overflowWrap: "anywhere",
              }}
            >
              {item.qualification}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ minHeight: { sm: 48 }, mt: 0.6, overflowWrap: "anywhere" }}
            >
              {item.institution} · {item.location}
            </Typography>
            <Divider sx={{ my: 1.5 }} />
            <Typography
              variant="body2"
              color="primary.dark"
              sx={{ mt: "auto", fontWeight: 700 }}
            >
              {item.result}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}

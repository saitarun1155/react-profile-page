import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import SectionHeading from "./SectionHeading.jsx";

export default function SkillsSection({ skills }) {
  const accents = ["#635bff", "#14877d", "#bd7940", "#477bb7", "#8562a8"];

  return (
    <Paper
      id="skills"
      component="section"
      variant="outlined"
      sx={{ p: "clamp(18px, 2.2vw, 32px)", scrollMarginTop: 16, minWidth: 0 }}
    >
      <SectionHeading index="04">Technical Skills</SectionHeading>
      <Stack divider={<Box sx={{ borderBottom: "1px solid #e9ecf2" }} />}>
        {Object.entries(skills).map(([category, items], index) => (
          <Box
            key={category}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "105px minmax(0, 1fr)" },
              alignItems: "start",
              gap: { xs: 1, sm: 2 },
              minWidth: 0,
              py: 1.75,
            }}
          >
            <Typography
              component="h3"
              variant="subtitle2"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.8,
                minHeight: 32,
                color: "text.primary",
                fontWeight: 700,
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: accents[index % accents.length],
                }}
              />
              {category}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-start",
                gap: 0.75,
                minWidth: 0,
                width: "100%",
              }}
            >
              {items.split(", ").map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  size="small"
                  variant="outlined"
                  sx={{
                    maxWidth: "100%",
                    minWidth: 0,
                    flex: "0 1 auto",
                    height: "auto",
                    minHeight: 32,
                    bgcolor: "#fff",
                    borderColor: "#e2e5ed",
                    color: "#344054",
                    "& .MuiChip-label": {
                      px: 1,
                      py: 0.65,
                      whiteSpace: "normal",
                      overflowWrap: "break-word",
                      textAlign: "left",
                    },
                    transition:
                      "border-color 140ms ease, color 140ms ease, background-color 140ms ease",
                    "&:hover": {
                      bgcolor: "#f1f0ff",
                      borderColor: accents[index % accents.length],
                      color: accents[index % accents.length],
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

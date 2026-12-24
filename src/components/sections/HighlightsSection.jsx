import { Box, Paper, Stack, Typography } from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import SectionHeading from "./SectionHeading.jsx";

function HighlightList({ id, index, title, items, Icon }) {
  return (
    <Paper
      id={id}
      component="section"
      variant="outlined"
      sx={{ p: "clamp(18px, 2.2vw, 32px)", scrollMarginTop: 16, minWidth: 0 }}
    >
      <SectionHeading index={index}>{title}</SectionHeading>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: 1.25,
        }}
      >
        {items.map((item, itemIndex) => (
          <Stack
            component="article"
            direction="row"
            alignItems="flex-start"
            spacing={1.5}
            key={item}
            sx={{
              minWidth: 0,
              p: 1.75,
              border: "1px solid #e9ecf2",
              borderRadius: 2.5,
              bgcolor: itemIndex % 2 === 0 ? "#fbfbfe" : "#fff",
              transition: "border-color 160ms ease, box-shadow 160ms ease",
              "&:hover": {
                borderColor: "#c8c4fb",
                boxShadow: "0 6px 18px rgba(27,39,67,.06)",
              },
              "@media (prefers-reduced-motion: reduce)": { transition: "none" },
            }}
          >
            <Box
              sx={{
                flexShrink: 0,
                width: 36,
                height: 36,
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                bgcolor: "#f1f0ff",
                color: "primary.main",
              }}
            >
              <Icon fontSize="small" />
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ pt: 0.5, overflowWrap: "anywhere" }}
            >
              {item}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Paper>
  );
}

export default function HighlightsSection({ achievements, certifications }) {
  return (
    <>
      <HighlightList
        id="achievements"
        index="05"
        title="Key Achievements"
        items={achievements}
        Icon={EmojiEventsOutlinedIcon}
      />
      <HighlightList
        id="certifications"
        index="06"
        title="Certifications & Training"
        items={certifications}
        Icon={WorkspacePremiumOutlinedIcon}
      />
    </>
  );
}

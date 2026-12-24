import { Box, Chip, Stack, Typography } from "@mui/material";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

export default function CareerEntry({ role }) {
  return (
    <Box component="article" sx={{ minWidth: 0 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "flex-start" }}
        spacing={1.25}
        sx={{ mb: 2.5 }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="h3"
            variant="h6"
            sx={{ fontWeight: 700, overflowWrap: "anywhere" }}
          >
            {role.title}
          </Typography>
          <Stack
            direction="row"
            spacing={0.6}
            alignItems="center"
            sx={{ mt: 0.5, color: "text.secondary", minWidth: 0 }}
          >
            <LocationOnOutlinedIcon sx={{ fontSize: 16, flexShrink: 0 }} />
            <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
              {role.company}
            </Typography>
          </Stack>
        </Box>
        <Chip
          icon={<CalendarMonthOutlinedIcon />}
          label={role.period}
          size="small"
          sx={{
            flexShrink: 0,
            bgcolor: "#f1f0ff",
            color: "#5149c9",
            fontWeight: 700,
            "& .MuiChip-icon": { color: "inherit", fontSize: 16 },
          }}
        />
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: 1.25,
        }}
      >
        {role.points.map((point, index) => (
          <Box
            key={point.title}
            sx={{
              minWidth: 0,
              p: 1.75,
              border: "1px solid #e9ecf2",
              borderLeft: "3px solid #8179ef",
              borderRadius: 2.5,
              bgcolor: index % 2 === 0 ? "#fbfbfe" : "#fff",
              transition:
                "border-color 160ms ease, background-color 160ms ease, transform 160ms ease",
              "&:hover": {
                borderColor: "#c8c4fb",
                bgcolor: "#f8f7ff",
                transform: "translateY(-2px)",
              },
              "@media (prefers-reduced-motion: reduce)": { transition: "none" },
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 700, lineHeight: 1.4 }}
            >
              {point.title}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.65, lineHeight: 1.65, overflowWrap: "anywhere" }}
            >
              {point.detail}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

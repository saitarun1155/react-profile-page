import {
  Box,
  Button,
  Divider,
  Link,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

export default function PortfolioHeader({
  name,
  role,
  location,
  email,
  phone,
}) {
  return (
    <Paper
      component="header"
      elevation={0}
      sx={{
        p: "clamp(20px, 2.5vw, 36px)",
        position: "static",
        minWidth: 0,
        containerType: "inline-size",
        overflow: "hidden",
        color: "#f7f8ff",
        background:
          "linear-gradient(155deg, #202543 0%, #151a31 58%, #272044 100%)",
        border: "1px solid rgba(255,255,255,.09)",
        boxShadow: "0 24px 60px rgba(25, 29, 57, .18)",
        "@media (min-width: 900px)": {
          position: "sticky",
          top: 12,
          alignSelf: "start",
          maxHeight: "calc(100dvh - 24px)",
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(255,255,255,.24) transparent",
        },
        "&::before": {
          content: '""',
          width: 240,
          height: 240,
          borderRadius: "50%",
          right: -140,
          top: -145,
          background: "rgba(119, 105, 255, .18)",
          filter: "blur(2px)",
          pointerEvents: "none",
        },
      }}
    >
      <Stack spacing={2.5} sx={{ position: "relative" }}>
        <Box>
          <Typography
            variant="overline"
            sx={{ color: "#a9a3ff", letterSpacing: ".16em", fontWeight: 700 }}
          >
            FRONTEND ENGINEER
          </Typography>
          <Typography
            component="h1"
            variant="h3"
            sx={{
              lineHeight: 1.04,
              mt: 1.5,
              mb: 1.75,
              fontSize: "clamp(0.95rem, 6.1cqi, 2.3rem)",
              maxWidth: "100%",
              whiteSpace: "nowrap",
              letterSpacing: "-0.055em",
              transformOrigin: "left center",
            }}
          >
            {name}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#c8c7ff",
              fontWeight: 700,
              lineHeight: 1.4,
              fontSize: "clamp(1rem, 4.1cqi, 1.25rem)",
              overflowWrap: "anywhere",
            }}
          >
            {role}
          </Typography>
          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            sx={{ mt: 1, color: "rgba(245,247,255,.67)", minWidth: 0 }}
          >
            <LocationOnOutlinedIcon sx={{ fontSize: 17 }} />
            <Typography
              variant="body2"
              sx={{ minWidth: 0, overflowWrap: "anywhere" }}
            >
              {location}
            </Typography>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,.12)" }} />

        <Box component="nav" aria-label="Page sections">
          <Typography
            variant="overline"
            sx={{
              color: "rgba(245,247,255,.46)",
              letterSpacing: ".14em",
              fontWeight: 700,
            }}
          >
            EXPLORE
          </Typography>
          <Stack spacing={0.35} sx={{ mt: 0.75 }}>
            {[
              ["01", "Profile", "summary"],
              ["02", "Experience", "experience"],
              ["03", "Internship", "internship"],
              ["04", "Technical skills", "skills"],
              ["05", "Key achievements", "achievements"],
              ["06", "Certifications & training", "certifications"],
              ["07", "Education", "education"],
            ].map(([number, label, id]) => (
              <Button
                key={id}
                href={`#${id}`}
                variant="text"
                sx={{
                  justifyContent: "flex-start",
                  gap: 1.5,
                  px: 1.25,
                  py: 0.6,
                  color: "rgba(245,247,255,.74)",
                  "&:hover": {
                    color: "white",
                    bgcolor: "rgba(255,255,255,.09)",
                  },
                }}
              >
                <Typography
                  component="span"
                  variant="caption"
                  sx={{ color: "#a9a3ff", fontWeight: 700 }}
                >
                  {number}
                </Typography>
                {label}
              </Button>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,.12)" }} />

        <Stack spacing={1.25}>
          <Typography
            variant="overline"
            sx={{
              color: "rgba(245,247,255,.46)",
              letterSpacing: ".14em",
              fontWeight: 700,
            }}
          >
            LET’S CONNECT
          </Typography>
          <Button
            component="a"
            href={`mailto:${email}`}
            variant="contained"
            fullWidth
            endIcon={<ArrowOutwardRoundedIcon />}
            sx={{
              bgcolor: "#756cff",
              py: 1.1,
              "&:hover": { bgcolor: "#6258ec" },
            }}
          >
            <EmailOutlinedIcon sx={{ fontSize: 17, mr: 1 }} />
            Get in touch
          </Button>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            justifyContent="center"
          >
            <PhoneOutlinedIcon
              sx={{ fontSize: 16, color: "rgba(245,247,255,.55)" }}
            />
            <Link
              href={`tel:${phone}`}
              underline="hover"
              sx={{ color: "rgba(245,247,255,.7)", fontSize: ".9rem" }}
            >
              {phone}
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  );
}

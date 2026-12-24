import { useEffect } from "react";
import { Box, Container } from "@mui/material";
import { useSelector } from "react-redux";
import PortfolioHeader from "./components/PortfolioHeader.jsx";
import EducationSection from "./components/sections/EducationSection.jsx";
import ExperienceSection from "./components/sections/ExperienceSection.jsx";
import HighlightsSection from "./components/sections/HighlightsSection.jsx";
import InternshipSection from "./components/sections/InternshipSection.jsx";
import ProfileSummary from "./components/sections/ProfileSummary.jsx";
import SkillsSection from "./components/sections/SkillsSection.jsx";

export default function App() {
  const p = useSelector((state) => state.profile);

  useEffect(() => {
    document.title = "Sai Tarun (Developer)";
  }, []);

  return (
    <Container
      maxWidth="xl"
      sx={{
        width: "100%",
        px: "clamp(12px, 3vw, 40px)",
        py: "clamp(16px, 4vw, 64px)",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "minmax(280px, 320px) minmax(0, 1fr)",
          },
          gap: "clamp(16px, 3vw, 40px)",
          alignItems: "start",
        }}
      >
        <PortfolioHeader
          name={p.name}
          role={p.role}
          location={p.location}
          email={p.email}
          phone={p.phone}
        />
        <Box
          component="main"
          sx={{
            display: "grid",
            gap: "clamp(16px, 2vw, 28px)",
            minWidth: 0,
            width: "100%",
          }}
        >
          <ProfileSummary summary={p.summary} />
          <ExperienceSection experience={p.experience} />
          <InternshipSection internship={p.internship} />
          <SkillsSection skills={p.skills} />
          <HighlightsSection
            achievements={p.achievements}
            certifications={p.certifications}
          />
          <EducationSection education={p.education} />
        </Box>
      </Box>
    </Container>
  );
}

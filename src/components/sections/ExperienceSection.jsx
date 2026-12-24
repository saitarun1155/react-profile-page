import { Divider, Paper, Stack } from "@mui/material";
import SectionHeading from "./SectionHeading.jsx";
import CareerEntry from "./CareerEntry.jsx";

export default function ExperienceSection({ experience }) {
  return (
    <Paper
      id="experience"
      component="section"
      variant="outlined"
      sx={{ p: "clamp(18px, 2.2vw, 32px)", scrollMarginTop: 16, minWidth: 0 }}
    >
      <SectionHeading index="02">Professional Experience</SectionHeading>
      <Stack spacing={2.5} divider={<Divider flexItem />}>
        {experience.map((job) => (
          <CareerEntry role={job} key={job.period} />
        ))}
      </Stack>
    </Paper>
  );
}

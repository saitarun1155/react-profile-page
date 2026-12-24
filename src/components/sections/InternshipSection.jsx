import { Paper } from "@mui/material";
import SectionHeading from "./SectionHeading.jsx";
import CareerEntry from "./CareerEntry.jsx";

export default function InternshipSection({ internship }) {
  return (
    <Paper
      id="internship"
      component="section"
      variant="outlined"
      sx={{ p: "clamp(18px, 2.2vw, 32px)", scrollMarginTop: 16, minWidth: 0 }}
    >
      <SectionHeading index="03">Internship</SectionHeading>
      <CareerEntry role={internship} />
    </Paper>
  );
}

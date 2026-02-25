import Grid from "@mui/material/Grid";
import { Paper, Typography } from "@mui/material";

interface Props {
  total: number;
  average: number;
  excellent: number;
  good: number;
}

const StatCard = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <Paper
    elevation={3}
    sx={{
      p: 3,
      textAlign: "center",
      borderRadius: 3,
      transition: "0.3s",
      "&:hover": {
        transform: "translateY(-4px)",
      },
    }}
  >
    <Typography variant="h5" fontWeight="bold">
      {value}
    </Typography>
    <Typography color="text.secondary">
      {label}
    </Typography>
  </Paper>
);

const StatsSection: React.FC<Props> = ({
  total,
  average,
  excellent,
  good,
}) => {
  return (
    <Grid container spacing={3} sx={{ mb: 5 }}>
      <Grid size={{ xs: 12, md: 3 }}>
        <StatCard label="Total Candidates" value={total} />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <StatCard label="Average Score" value={`${average}%`} />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <StatCard label="Excellent" value={excellent} />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <StatCard label="Good" value={good} />
      </Grid>
    </Grid>
  );
};

export default StatsSection;
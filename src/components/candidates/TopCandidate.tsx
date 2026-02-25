import { Paper, Typography, LinearProgress, Box, Chip } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { Candidate } from "../../types/candidate";

interface Props {
  candidate: Candidate;
}

const TopCandidate: React.FC<Props> = ({ candidate }) => {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 4,
        mb: 5,
        borderRadius: 3,
        background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
        color: "white",
      }}
    >
      <Box display="flex" alignItems="center" gap={1}>
        <EmojiEventsIcon sx={{ color: "gold" }} />
        <Typography variant="h6">Top Candidate — Best Match</Typography>
      </Box>

      <Typography variant="h5" mt={2} fontWeight="bold">
        {candidate.name}
      </Typography>

      <Typography mt={1}>Score: {candidate.score}%</Typography>

      <LinearProgress
        variant="determinate"
        value={candidate.score}
        sx={{
          mt: 2,
          height: 8,
          borderRadius: 5,
          backgroundColor: "rgba(255,255,255,0.3)",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "gold",
          },
        }}
      />

      <Chip
        label={candidate.ranking}
        sx={{
          mt: 2,
          backgroundColor: "white",
          color: "black",
        }}
      />
    </Paper>
  );
};

export default TopCandidate;

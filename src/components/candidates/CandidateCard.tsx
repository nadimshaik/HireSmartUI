import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Button,
  Box,
  Avatar,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Candidate } from "../../types/candidate";

interface Props {
  candidate: Candidate;
  isShortlisted: boolean;
  onToggle: (c: Candidate) => void;
  onDelete: (c: Candidate) => void;
}

const CandidateCard: React.FC<Props> = ({
  candidate,
  isShortlisted,
  onToggle,
  onDelete,
}) => {
  const getColor = () => {
    if (candidate.score >= 80) return "success";
    if (candidate.score >= 60) return "warning";
    return "error";
  };

  return (
    <Card
      elevation={3}
      sx={{
        position: "relative",
        height: "100%",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
        },
      }}
    >
      {/* DELETE ICON */}
      <IconButton
        size="small"
        color="error"
        onClick={() => onDelete(candidate)}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
        }}
      >
        <DeleteIcon />
      </IconButton>

      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: "primary.main" }}>
            {candidate.name.charAt(0)}
          </Avatar>

          <Typography variant="h6" noWrap>
            {candidate.name}
          </Typography>
        </Box>

        <Typography mt={2} fontWeight={500}>
          {candidate.score}%
        </Typography>

        <LinearProgress
          variant="determinate"
          value={candidate.score}
          color={getColor()}
          sx={{ mb: 2, height: 8, borderRadius: 5 }}
        />

        <Chip label={candidate.ranking} color={getColor()} />

        <Button
          fullWidth
          sx={{ mt: 3 }}
          variant="contained"
          color={isShortlisted ? "error" : "primary"}
          disabled={candidate.score <= 75 && !isShortlisted}
          onClick={() => onToggle(candidate)}
        >
          {isShortlisted ? "Remove from Shortlist" : "Shortlist Candidate"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default CandidateCard;

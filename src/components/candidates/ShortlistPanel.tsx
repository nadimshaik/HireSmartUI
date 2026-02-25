import { Paper, Typography, Box, Button } from "@mui/material";
import { Candidate } from "../../types/candidate";

interface Props {
  shortlisted: Candidate[];
  onToggle: (c: Candidate) => void;
}

const ShortlistPanel: React.FC<Props> = ({ shortlisted, onToggle }) => {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography variant="h6" mb={2}>
        ⭐ Shortlisted
      </Typography>

      {shortlisted.length === 0 && (
        <Typography color="text.secondary">
          No candidates shortlisted yet.
        </Typography>
      )}

      {shortlisted.map((c) => (
        <Box
          key={c.name}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={1}
        >
          <Typography noWrap>
            {c.name} — {c.score}%
          </Typography>

          <Button size="small" color="error" onClick={() => onToggle(c)}>
            Remove
          </Button>
        </Box>
      ))}
    </Paper>
  );
};

export default ShortlistPanel;

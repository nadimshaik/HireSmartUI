import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useAnalysis } from "../context/AnalysisContext";
import { useState, useEffect } from "react";

const HistoryPage = () => {
  const { sessions, selectSession, removeSession } = useAnalysis();
  const navigate = useNavigate();
  const { id } = useParams();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);

  // 🔥 If route has ID → auto-select session
  useEffect(() => {
    if (id) {
      selectSession(id);
    }
  }, [id]);

  const handleView = (sessionId: string) => {
    navigate(`/history/${sessionId}`); // 👈 update URL
    navigate("/"); // then go dashboard
  };

  const handleOpenDeleteDialog = (sessionId: string) => {
    setSessionToDelete(sessionId);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!sessionToDelete) return;

    removeSession(sessionToDelete);
    setDeleteDialogOpen(false);
    setSessionToDelete(null);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Analysis History
      </Typography>

      {sessions.length === 0 && (
        <Typography>No analysis sessions yet.</Typography>
      )}

      {sessions.map((session) => (
        <Paper key={session.id} sx={{ p: 3, mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            {new Date(session.createdAt).toLocaleString()}
          </Typography>

          <Typography variant="body1" mb={2}>
            {session.jobDescription.slice(0, 120)}...
          </Typography>

          <Typography variant="caption" display="block" mb={2}>
            Candidates: {session.results.length}
          </Typography>

          <Button
            variant="contained"
            sx={{ mr: 2 }}
            onClick={() => handleView(session.id)}
          >
            View
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={() => handleOpenDeleteDialog(session.id)}
          >
            Delete
          </Button>
        </Paper>
      ))}

      {/* 🔥 Confirm Delete Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Analysis Session</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this session?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleConfirmDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HistoryPage;

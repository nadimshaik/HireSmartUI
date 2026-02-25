// import React, { useMemo, useState } from "react";
// import {
//   Container,
//   TextField,
//   Button,
//   Box,
//   CircularProgress,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Typography,
//   Chip,
//   MenuItem,
//   Pagination,
// } from "@mui/material";

// import CandidateCard from "../components/candidates/CandidateCard";
// import ShortlistPanel from "../components/candidates/ShortlistPanel";
// import StatsSection from "../components/shared/StatsSection";
// import TopCandidate from "../components/candidates/TopCandidate";

// import { useShortlist } from "../context/ShortlistContext";
// import { Candidate, ApiResponse } from "../types/candidate";
// import { analyzeResumes } from "../services/api";
// import { useAnalysis } from "../context/AnalysisContext";

// const DashboardPage = () => {
//   const { shortlisted, toggleShortlist } = useShortlist();

//   const [jobDescription, setJobDescription] = useState("");
//   const [files, setFiles] = useState<File[]>([]);
//   // const [results, setResults] = useState<Candidate[]>([]);
//   // const [loading, setLoading] = useState(false);
//   // const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   const [page, setPage] = useState(1);
//   const rowsPerPage = 4;

//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [candidateToDelete, setCandidateToDelete] = useState<Candidate | null>(
//     null,
//   );

//   const { currentSession, loading, error, analyze, removeCandidate } = useAnalysis();

//   // ================= STATS =================

//   const stats = useMemo(() => {
//     if (!results.length) {
//       return { total: 0, average: 0, excellent: 0, good: 0, top: null };
//     }

//     const total = results.length;
//     const average = Math.round(
//       results.reduce((sum, c) => sum + c.score, 0) / total,
//     );

//     const excellent = results.filter((r) => r.score >= 80).length;
//     const good = results.filter((r) => r.score >= 60 && r.score < 80).length;

//     const top = [...results].sort((a, b) => b.score - a.score)[0];

//     return { total, average, excellent, good, top };
//   }, [results]);

//   // ================= FILTER =================

//   const filteredResults = useMemo(() => {
//     return results.filter((candidate) => {
//       const matchesSearch = candidate.name
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const matchesFilter = filter === "All" || candidate.ranking === filter;

//       return matchesSearch && matchesFilter;
//     });
//   }, [results, search, filter]);

//   const paginatedResults = useMemo(() => {
//     const start = (page - 1) * rowsPerPage;
//     return filteredResults.slice(start, start + rowsPerPage);
//   }, [filteredResults, page]);

//   // ================= DELETE =================

//   const handleOpenDeleteDialog = (candidate: Candidate) => {
//     setCandidateToDelete(candidate);
//     setDeleteDialogOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     if (!candidateToDelete) return;

//     removeCandidate(candidateToDelete.name);

//     setDeleteDialogOpen(false);
//     setCandidateToDelete(null);
//   };

//   // ================= ANALYZE =================

//   // const handleAnalyze = async () => {
//   //   if (!jobDescription || files.length === 0) {
//   //     setError("Please provide job description and upload resumes.");
//   //     return;
//   //   }

//   //   try {
//   //     setError("");
//   //     setLoading(true);

//   //     const data: ApiResponse = await analyzeResumes(
//   //       jobDescription,
//   //       files
//   //     );

//   //     setResults(data.results);
//   //     setFiles([]);
//   //     setPage(1);
//   //   } catch (err: any) {
//   //     setError(
//   //       err?.response?.data?.error || "Failed to analyze resumes"
//   //     );
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const handleAnalyze = () => {
//     analyze(jobDescription, files);
//     setFiles([]);
//     setPage(1);
//   };

//   // ================= EXPORT =================

//   const exportToCSV = () => {
//     if (!results.length) return;

//     const headers = ["Name", "Score", "Ranking"];

//     const rows = results.map((c) => [c.name, c.score, c.ranking]);

//     const csvContent = [headers, ...rows]
//       .map((row) => row.map((field) => `"${field}"`).join(","))
//       .join("\n");

//     const blob = new Blob([csvContent], {
//       type: "text/csv",
//     });

//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "HireSmartAI_Report.csv";
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   return (
//     <Container maxWidth="xl">
//       {/* INPUT SECTION */}
//       <Box mb={4}>
//         <TextField
//           fullWidth
//           multiline
//           rows={4}
//           label="Job Description"
//           value={jobDescription}
//           onChange={(e) => setJobDescription(e.target.value)}
//           sx={{ mb: 2 }}
//         />

//         <Button variant="contained" component="label">
//           Upload Resumes
//           <input
//             hidden
//             type="file"
//             multiple
//             accept="application/pdf"
//             onChange={(e) => {
//               if (e.target.files) {
//                 setFiles(Array.from(e.target.files));
//               }
//             }}
//           />
//         </Button>

//         {files.length > 0 && (
//           <Chip
//             label={`${files.length} file(s) selected`}
//             color="primary"
//             sx={{ mx: 2 }}
//           />
//         )}

//         <Button
//           sx={{ ml: 2 }}
//           variant="contained"
//           onClick={handleAnalyze}
//           disabled={loading}
//         >
//           {loading ? <CircularProgress size={20} /> : "Analyze"}
//         </Button>

//         {results.length > 0 && (
//           <Button sx={{ ml: 2 }} variant="outlined" onClick={exportToCSV}>
//             Export CSV
//           </Button>
//         )}
//       </Box>

//       {error && <Alert severity="error">{error}</Alert>}

//       {results.length > 0 && (
//         <>
//           <StatsSection
//             total={stats.total}
//             average={stats.average}
//             excellent={stats.excellent}
//             good={stats.good}
//           />

//           {stats.top && <TopCandidate candidate={stats.top} />}

//           {/* SEARCH + FILTER */}
//           <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
//             <TextField
//               label="Search"
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//               }}
//             />

//             <TextField
//               select
//               label="Filter"
//               value={filter}
//               onChange={(e) => {
//                 setFilter(e.target.value);
//                 setPage(1);
//               }}
//             >
//               <MenuItem value="All">All</MenuItem>
//               <MenuItem value="Excellent">Excellent</MenuItem>
//               <MenuItem value="Good">Good</MenuItem>
//               <MenuItem value="Weak">Weak</MenuItem>
//             </TextField>
//           </Box>

//           {/* CANDIDATES + SHORTLIST */}
//           <Box sx={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
//             <Box sx={{ flex: 2 }}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   flexWrap: "wrap",
//                   gap: 3,
//                 }}
//               >
//                 {paginatedResults.map((candidate) => (
//                   <Box
//                     key={candidate.name}
//                     sx={{
//                       flex: "1 1 calc(50% - 12px)",
//                       minWidth: 300,
//                     }}
//                   >
//                     <CandidateCard
//                       candidate={candidate}
//                       isShortlisted={shortlisted.some(
//                         (c) => c.name === candidate.name,
//                       )}
//                       onToggle={toggleShortlist}
//                       onDelete={handleOpenDeleteDialog}
//                     />
//                   </Box>
//                 ))}
//               </Box>

//               <Box
//                 sx={{
//                   mt: 4,
//                   display: "flex",
//                   justifyContent: "center",
//                 }}
//               >
//                 <Pagination
//                   count={Math.ceil(filteredResults.length / rowsPerPage)}
//                   page={page}
//                   onChange={(e, value) => setPage(value)}
//                   color="primary"
//                 />
//               </Box>
//             </Box>

//             <Box sx={{ flex: 1, minWidth: 280 }}>
//               <ShortlistPanel
//                 shortlisted={shortlisted}
//                 onToggle={toggleShortlist}
//               />
//             </Box>
//           </Box>
//         </>
//       )}

//       {/* DELETE DIALOG */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={() => setDeleteDialogOpen(false)}
//       >
//         <DialogTitle>Delete Candidate</DialogTitle>
//         <DialogContent>
//           <Typography>
//             Are you sure you want to delete{" "}
//             <strong>{candidateToDelete?.name}</strong>?
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialogOpen(false)}>NO</Button>
//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleConfirmDelete}
//           >
//             YES
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// };

// export default DashboardPage;




import React, { useMemo, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Box,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Chip,
  MenuItem,
  Pagination,
} from "@mui/material";

import CandidateCard from "../components/candidates/CandidateCard";
import ShortlistPanel from "../components/candidates/ShortlistPanel";
import StatsSection from "../components/shared/StatsSection";
import TopCandidate from "../components/candidates/TopCandidate";

import { useShortlist } from "../context/ShortlistContext";
import { useAnalysis } from "../context/AnalysisContext";
import { Candidate } from "../types/candidate";

const DashboardPage = () => {
  const { shortlisted, toggleShortlist } = useShortlist();
  const { currentSession, loading, error, analyze,  removeCandidateFromSession, } =
    useAnalysis();

  const results = currentSession?.results || [];

  const [jobDescription, setJobDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [candidateToDelete, setCandidateToDelete] =
    useState<Candidate | null>(null);

  const rowsPerPage = 4;

  // ================= STATS =================

  const stats = useMemo(() => {
    if (!results.length) {
      return { total: 0, average: 0, excellent: 0, good: 0, top: null };
    }

    const total = results.length;
    const average = Math.round(
      results.reduce((sum, c) => sum + c.score, 0) / total
    );

    const excellent = results.filter((r) => r.score >= 80).length;
    const good = results.filter(
      (r) => r.score >= 60 && r.score < 80
    ).length;

    const top = [...results].sort((a, b) => b.score - a.score)[0];

    return { total, average, excellent, good, top };
  }, [results]);

  // ================= FILTER =================

  const filteredResults = useMemo(() => {
    return results.filter((candidate) => {
      const matchesSearch = candidate.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || candidate.ranking === filter;

      return matchesSearch && matchesFilter;
    });
  }, [results, search, filter]);

  const paginatedResults = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredResults.slice(start, start + rowsPerPage);
  }, [filteredResults, page]);

  // ================= DELETE =================

  const handleOpenDeleteDialog = (candidate: Candidate) => {
    setCandidateToDelete(candidate);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!candidateToDelete) return;

   removeCandidateFromSession(candidateToDelete.name);

    setDeleteDialogOpen(false);
    setCandidateToDelete(null);
  };

  // ================= ANALYZE =================

  const handleAnalyze = () => {
    analyze(jobDescription, files);
    setFiles([]);
    setPage(1);
  };

  // ================= EXPORT =================

  const exportToCSV = () => {
    if (!results.length) return;

    const headers = ["Name", "Score", "Ranking"];

    const rows = results.map((c) => [
      c.name,
      c.score,
      c.ranking,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((field) => `"${field}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "HireSmartAI_Report.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Container maxWidth="xl">
      {/* INPUT SECTION */}
      <Box mb={4}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Job Description"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" component="label">
          Upload Resumes
          <input
            hidden
            type="file"
            multiple
            accept="application/pdf"
            onChange={(e) => {
              if (e.target.files) {
                setFiles(Array.from(e.target.files));
              }
            }}
          />
        </Button>

        {files.length > 0 && (
          <Chip
            label={`${files.length} file(s) selected`}
            sx={{ mx: 2 }}
          />
        )}

        <Button
          sx={{ ml: 2 }}
          variant="contained"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? (
            <CircularProgress size={20} />
          ) : (
            "Analyze"
          )}
        </Button>

        {results.length > 0 && (
          <Button
            sx={{ ml: 2 }}
            variant="outlined"
            onClick={exportToCSV}
          >
            Export CSV
          </Button>
        )}
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      {results.length > 0 && (
        <>
          <StatsSection {...stats} />
          {stats.top && <TopCandidate candidate={stats.top} />}

          {/* SEARCH + FILTER */}
          <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <TextField
              label="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />

            <TextField
              select
              label="Filter"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Excellent">Excellent</MenuItem>
              <MenuItem value="Good">Good</MenuItem>
              <MenuItem value="Weak">Weak</MenuItem>
            </TextField>
          </Box>

          <Box sx={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            <Box sx={{ flex: 2 }}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                {paginatedResults.map((candidate) => (
                  <Box
                    key={candidate.name}
                    sx={{
                      flex: "1 1 calc(50% - 12px)",
                      minWidth: 300,
                    }}
                  >
                    <CandidateCard
                      candidate={candidate}
                      isShortlisted={shortlisted.some(
                        (c) => c.name === candidate.name
                      )}
                      onToggle={toggleShortlist}
                      onDelete={handleOpenDeleteDialog}
                    />
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Pagination
                  count={Math.ceil(
                    filteredResults.length / rowsPerPage
                  )}
                  page={page}
                  onChange={(e, value) => setPage(value)}
                />
              </Box>
            </Box>

            <Box sx={{ flex: 1, minWidth: 280 }}>
              <ShortlistPanel
                shortlisted={shortlisted}
                onToggle={toggleShortlist}
              />
            </Box>
          </Box>
        </>
      )}

      {/* DELETE DIALOG */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Candidate</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete{" "}
            <strong>{candidateToDelete?.name}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            NO
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleConfirmDelete}
          >
            YES
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DashboardPage;
import { createContext, useContext, useState } from "react";
import { Candidate, ApiResponse, AnalysisSession } from "../types/candidate";
import { analyzeResumes } from "../services/api";

interface AnalysisContextType {
  sessions: AnalysisSession[];
  currentSession: AnalysisSession | null;
  loading: boolean;
  error: string;
  analyze: (jobDescription: string, files: File[]) => Promise<void>;
  selectSession: (id: string) => void;
  removeSession: (id: string) => void;
  removeCandidateFromSession: (name: string) => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(
  undefined,
);

export const AnalysisProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [sessions, setSessions] = useState<AnalysisSession[]>(() => {
    const stored = localStorage.getItem("analysisSessions");
    return stored ? JSON.parse(stored) : [];
  });

  const [currentSession, setCurrentSession] = useState<AnalysisSession | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async (jobDescription: string, files: File[]) => {
    if (!jobDescription || files.length === 0) {
      setError("Please provide job description and upload resumes.");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const data: ApiResponse = await analyzeResumes(jobDescription, files);

      const newSession: AnalysisSession = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        jobDescription,
        results: data.results,
      };

      const updatedSessions = [newSession, ...sessions];

      setSessions(updatedSessions);
      setCurrentSession(newSession);

      localStorage.setItem("analysisSessions", JSON.stringify(updatedSessions));
    } catch (err: any) {
      setError(err?.response?.data?.error || "Failed to analyze resumes");
    } finally {
      setLoading(false);
    }
  };

  const selectSession = (id: string) => {
    const found = sessions.find((s) => s.id === id) || null;
    setCurrentSession(found);
  };

  const removeSession = (id: string) => {
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    localStorage.setItem("analysisSessions", JSON.stringify(updated));

    if (currentSession?.id === id) {
      setCurrentSession(null);
    }
  };

  const removeCandidateFromSession = (name: string) => {
    if (!currentSession) return;

    const updatedResults = currentSession.results.filter(
      (c) => c.name !== name,
    );

    const updatedSession = {
      ...currentSession,
      results: updatedResults,
    };

    const updatedSessions = sessions.map((s) =>
      s.id === currentSession.id ? updatedSession : s,
    );

    setSessions(updatedSessions);
    setCurrentSession(updatedSession);

    localStorage.setItem("analysisSessions", JSON.stringify(updatedSessions));
  };

  return (
    <AnalysisContext.Provider
      value={{
        sessions,
        currentSession,
        loading,
        error,
        analyze,
        selectSession,
        removeSession,
        removeCandidateFromSession,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error("useAnalysis must be used inside AnalysisProvider");
  }
  return context;
};

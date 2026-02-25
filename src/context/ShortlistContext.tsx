import { createContext, useContext, useState } from "react";
import { Candidate } from "../types/candidate";

interface ShortlistContextType {
  shortlisted: Candidate[];
  toggleShortlist: (candidate: Candidate) => void;
}

const ShortlistContext = createContext<ShortlistContextType | undefined>(
  undefined,
);

export const ShortlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [shortlisted, setShortlisted] = useState<Candidate[]>([]);

  const toggleShortlist = (candidate: Candidate) => {
    const exists = shortlisted.find((c) => c.name === candidate.name);

    if (exists) {
      setShortlisted(shortlisted.filter((c) => c.name !== candidate.name));
    } else {
      setShortlisted([...shortlisted, candidate]);
    }
  };

  return (
    <ShortlistContext.Provider value={{ shortlisted, toggleShortlist }}>
      {children}
    </ShortlistContext.Provider>
  );
};

export const useShortlist = () => {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error("useShortlist must be used inside ShortlistProvider");
  }
  return context;
};

// ============================================================================
// InvestMind AI — Search Bar Component
// ============================================================================

"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Loader2, X, Building2 } from "lucide-react";
import { useCompanySearch } from "@/hooks/use-company-search";

interface SearchBarProps {
  onAnalyze: (company: string) => void;
  isLoading: boolean;
}

export function SearchBar({ onAnalyze, isLoading }: SearchBarProps) {
  const { query, results, isSearching, setQuery, handleQueryChange, clearResults } =
    useCompanySearch();
  const [isFocused, setIsFocused] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const showDropdown = isFocused && results.length > 0;

  useEffect(() => {
    const updatePos = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDropdownPos({
          top: rect.bottom + 12 + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
        });
      }
    };
    if (showDropdown) {
      updatePos();
      window.addEventListener("resize", updatePos);
      window.addEventListener("scroll", updatePos, true);
    }
    return () => {
      window.removeEventListener("resize", updatePos);
      window.removeEventListener("scroll", updatePos, true);
    };
  }, [showDropdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onAnalyze(query.trim());
      clearResults();
      inputRef.current?.blur();
    }
  };

  const handleSelect = (name: string) => {
    setQuery(name);
    clearResults();
    onAnalyze(name);
    inputRef.current?.blur();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        clearResults();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [clearResults]);

  return (
    <>
      <div className="relative w-full z-40" ref={containerRef}>
        <form onSubmit={handleSubmit}>
          <div
            className={`group relative flex items-center gap-3 rounded-full border bg-white/80 dark:bg-slate-900/80 px-6 py-4 backdrop-blur-2xl transition-all duration-500 ${
              isFocused
                ? "border-primary/50 shadow-[0_0_40px_-10px_rgba(124,58,237,0.3)] bg-white dark:bg-slate-900"
                : "border-slate-200 dark:border-slate-800 hover:border-primary/30 hover:shadow-[0_0_30px_-15px_rgba(124,58,237,0.2)]"
            }`}
          >
            <Search className={`h-5 w-5 flex-shrink-0 transition-colors duration-300 ${isFocused ? "text-primary" : "text-slate-400 dark:text-slate-500"}`} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              placeholder="Ask InvestMind about a company (e.g., Apple, Tesla)..."
              className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 text-lg outline-none font-medium"
              disabled={isLoading}
              id="company-search-input"
              autoComplete="off"
            />
            
            {query && !isLoading && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  clearResults();
                  inputRef.current?.focus();
                }}
                className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="relative overflow-hidden flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_-5px_rgba(124,58,237,0.7)] group-focus-within:ring-2 ring-primary/20 ring-offset-2 ring-offset-background disabled:hover:scale-100"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze</span>
                </>
              )}
              {/* Glossy overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </form>
      </div>

      {/* Autocomplete Dropdown in Portal */}
      {showDropdown && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: dropdownPos.top,
              left: dropdownPos.left,
              width: dropdownPos.width,
            }}
            className="z-[9999] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
          >
            <div className="max-h-[400px] overflow-y-auto">
              {results.map((result, i) => (
                <motion.button
                  key={result.symbol}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onMouseDown={(e) => {
                    e.preventDefault(); // Prevent input blur so dropdown stays open
                    handleSelect(result.name);
                  }}
                  className="group flex w-full flex-col px-6 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 border-b border-slate-100 dark:border-slate-800/50 last:border-0"
                >
                  <div className="flex items-center gap-4 w-full">
                    {/* Placeholder for Logo */}
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                      <Building2 className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 w-full">
                        <span className="text-slate-900 dark:text-white font-semibold text-base truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {result.name}
                        </span>
                        <span className="shrink-0 rounded-md bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 px-2 py-1 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
                          {result.symbol}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-sm">{result.region === "US" ? "NASDAQ/NYSE" : result.region}</span>
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-sm">{result.type}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import ToolPageWrapper from "@/components/ToolPageWrapper";
import { Play, RefreshCw, Trash2, Database, Table, Plus, Download, Terminal, CheckCircle2, AlertCircle, FileCode } from "lucide-react";
import toast from "react-hot-toast";

interface TableSchema {
  name: string;
  columns: string[];
  rows: Record<string, any>[];
}

const DEFAULT_SCHEMA: TableSchema[] = [
  {
    name: "users",
    columns: ["id", "username", "email", "role", "created_at"],
    rows: [
      { id: 1, username: "alex_dev", email: "alex@devforge.io", role: "admin", created_at: "2025-01-10" },
      { id: 2, username: "sarah_code", email: "sarah@devforge.io", role: "editor", created_at: "2025-01-15" },
      { id: 3, username: "mike_backend", email: "mike@devforge.io", role: "viewer", created_at: "2025-02-01" },
      { id: 4, username: "emily_ui", email: "emily@devforge.io", role: "editor", created_at: "2025-02-10" },
      { id: 5, username: "david_sec", email: "david@devforge.io", role: "admin", created_at: "2025-02-18" },
    ],
  },
  {
    name: "projects",
    columns: ["id", "title", "owner_id", "status", "budget"],
    rows: [
      { id: 101, title: "DevForge Suite", owner_id: 1, status: "active", budget: 15000 },
      { id: 102, title: "Cloud Migrator", owner_id: 2, status: "pending", budget: 8500 },
      { id: 103, title: "Secure Vault", owner_id: 5, status: "active", budget: 24000 },
      { id: 104, title: "API Gateway", owner_id: 1, status: "completed", budget: 12000 },
    ],
  },
  {
    name: "logs",
    columns: ["id", "user_id", "action", "ip_address", "timestamp"],
    rows: [
      { id: 1001, user_id: 1, action: "LOGIN", ip_address: "192.168.1.10", timestamp: "2025-02-20 08:30:00" },
      { id: 1002, user_id: 2, action: "UPDATE_PROFILE", ip_address: "192.168.1.15", timestamp: "2025-02-20 09:12:45" },
      { id: 1003, user_id: 3, action: "VIEW_PROJECT", ip_address: "192.168.1.42", timestamp: "2025-02-20 10:05:22" },
      { id: 1004, user_id: 1, action: "DELETE_RECORD", ip_address: "192.168.1.10", timestamp: "2025-02-20 11:40:10" },
    ],
  },
];

const PRESET_QUERIES = [
  { name: "Select All Users", query: "SELECT * FROM users;" },
  { name: "Filter Admins", query: "SELECT username, email FROM users WHERE role = 'admin';" },
  { name: "Join Users & Projects", query: "SELECT users.username, projects.title, projects.status FROM users JOIN projects ON users.id = projects.owner_id;" },
  { name: "Count Active Projects", query: "SELECT status, COUNT(*) as total_projects FROM projects GROUP BY status;" },
  { name: "High Budget Projects", query: "SELECT * FROM projects WHERE budget > 10000 ORDER BY budget DESC;" },
];

export default function SqlPlaygroundPage() {
  const [tables, setTables] = useState<TableSchema[]>(DEFAULT_SCHEMA);
  const [query, setQuery] = useState<string>("SELECT * FROM users;");
  const [result, setResult] = useState<{
    columns: string[];
    rows: Record<string, any>[];
    executionTimeMs: number;
    error?: string;
  } | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"results" | "schema" | "history">("results");

  // Basic SQL interpreter simulation
  const executeQuery = () => {
    const startTime = performance.now();
    const cleanQuery = query.trim().replace(/;$/, "");

    try {
      if (!cleanQuery) {
        throw new Error("Please enter a valid SQL query.");
      }

      const upperQuery = cleanQuery.toUpperCase();

      // Simple SELECT * FROM <table>
      if (upperQuery.startsWith("SELECT * FROM ")) {
        const tableName = cleanQuery.split(/\s+/)[3]?.toLowerCase();
        const table = tables.find((t) => t.name === tableName);
        if (!table) throw new Error(`Table '${tableName}' does not exist.`);

        const endTime = performance.now();
        setResult({
          columns: table.columns,
          rows: table.rows,
          executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
        });
        addToHistory(query);
        setActiveTab("results");
        toast.success(`Query executed successfully (${table.rows.length} rows)`);
        return;
      }

      // Simple SELECT col1, col2 FROM <table> WHERE col = val
      if (upperQuery.startsWith("SELECT ")) {
        // Parse basic SELECT query structure
        const fromIdx = upperQuery.indexOf(" FROM ");
        if (fromIdx === -1) throw new Error("Syntax error: missing FROM clause.");

        const selectPart = cleanQuery.substring(7, fromIdx).trim();
        const remainder = cleanQuery.substring(fromIdx + 6).trim();
        const remainderParts = remainder.split(/\s+(WHERE|GROUP BY|ORDER BY|JOIN)\s+/i);
        const tableName = remainderParts[0].trim().toLowerCase();

        const table = tables.find((t) => t.name === tableName);
        if (!table) throw new Error(`Table '${tableName}' does not exist.`);

        let workingRows = [...table.rows];

        // Handle JOIN
        let targetColumns = selectPart === "*" ? [...table.columns] : selectPart.split(",").map((c) => c.trim());
        let workingColumns = [...table.columns];

        if (upperQuery.includes(" JOIN ")) {
          const joinMatch = cleanQuery.match(/JOIN\s+(\w+)\s+ON\s+([\w.]+)\s*=\s*([\w.]+)/i);
          if (joinMatch) {
            const joinTableName = joinMatch[1].toLowerCase();
            const leftCol = joinMatch[2].trim();
            const rightCol = joinMatch[3].trim();

            const joinTable = tables.find((t) => t.name === joinTableName);
            if (!joinTable) throw new Error(`Table '${joinTableName}' does not exist for JOIN.`);

            workingColumns = [...table.columns, ...joinTable.columns.map((c) => `${joinTable.name}.${c}`)];
            if (selectPart === "*") {
              targetColumns = workingColumns;
            }

            const joinedRows: Record<string, any>[] = [];
            table.rows.forEach((r1) => {
              joinTable.rows.forEach((r2) => {
                const val1 = r1[leftCol.split(".")[1] || leftCol];
                const val2 = r2[rightCol.split(".")[1] || rightCol];
                if (val1 === val2) {
                  const combined: Record<string, any> = { ...r1 };
                  Object.keys(r2).forEach((k) => {
                    combined[`${joinTable.name}.${k}`] = r2[k];
                  });
                  joinedRows.push(combined);
                }
              });
            });
            workingRows = joinedRows;
          }
        }

        // Handle WHERE clause
        const whereIdx = upperQuery.indexOf(" WHERE ");
        if (whereIdx !== -1) {
          const afterWhere = cleanQuery.substring(whereIdx + 7).trim();
          const conditionPart = afterWhere.split(/\s+(GROUP BY|ORDER BY)\s+/i)[0].trim();
          
          // Simple parser for col = 'val' or col > num
          const matchEq = conditionPart.match(/^([\w.]+)\s*(=|!=|>|<|>=|<=)\s*(['"]?)(.*?)\3$/);
          if (matchEq) {
            const col = matchEq[1];
            const op = matchEq[2];
            const val = matchEq[4];

            workingRows = workingRows.filter((row) => {
              const cellVal = row[col];
              if (cellVal === undefined) return false;
              if (op === "=") return String(cellVal) === val;
              if (op === "!=") return String(cellVal) !== val;
              if (op === ">") return Number(cellVal) > Number(val);
              if (op === "<") return Number(cellVal) < Number(val);
              if (op === ">=") return Number(cellVal) >= Number(val);
              if (op === "<=") return Number(cellVal) <= Number(val);
              return true;
            });
          }
        }

        // Handle GROUP BY (basic count support)
        const groupIdx = upperQuery.indexOf(" GROUP BY ");
        if (groupIdx !== -1 && upperQuery.includes("COUNT(*)")) {
          const groupCol = cleanQuery.substring(groupIdx + 10).trim().split(/\s+/)[0];
          const groupedMap: Record<string, number> = {};
          workingRows.forEach((r) => {
            const gVal = r[groupCol] ?? "NULL";
            groupedMap[gVal] = (groupedMap[gVal] || 0) + 1;
          });

          const groupRows = Object.keys(groupedMap).map((k) => ({
            [groupCol]: k,
            total_projects: groupedMap[k],
          }));

          const endTime = performance.now();
          setResult({
            columns: [groupCol, "total_projects"],
            rows: groupRows,
            executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
          });
          addToHistory(query);
          setActiveTab("results");
          toast.success("Query executed successfully");
          return;
        }

        // Handle ORDER BY
        const orderIdx = upperQuery.indexOf(" ORDER BY ");
        if (orderIdx !== -1) {
          const orderPart = cleanQuery.substring(orderIdx + 10).trim();
          const isDesc = orderPart.toUpperCase().endsWith(" DESC");
          const orderCol = orderPart.replace(/\s+(ASC|DESC)$/i, "").trim();

          workingRows.sort((a, b) => {
            const valA = a[orderCol];
            const valB = b[orderCol];
            if (valA < valB) return isDesc ? 1 : -1;
            if (valA > valB) return isDesc ? -1 : 1;
            return 0;
          });
        }

        // Project final columns
        const finalCols = targetColumns.map((c) => c.includes(".") ? c : c);
        const projectedRows = workingRows.map((row) => {
          const newRow: Record<string, any> = {};
          finalCols.forEach((col) => {
            newRow[col] = row[col] !== undefined ? row[col] : null;
          });
          return newRow;
        });

        const endTime = performance.now();
        setResult({
          columns: finalCols,
          rows: projectedRows,
          executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
        });
        addToHistory(query);
        setActiveTab("results");
        toast.success(`Query executed successfully (${projectedRows.length} rows)`);
        return;
      }

      throw new Error("Unsupported or invalid SQL statement. Try one of the preset queries.");
    } catch (err: any) {
      const endTime = performance.now();
      setResult({
        columns: [],
        rows: [],
        executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
        error: err.message || "Execution error",
      });
      setActiveTab("results");
      toast.error(err.message || "SQL execution failed");
    }
  };

  const addToHistory = (q: string) => {
    setHistory((prev) => [q, ...prev.filter((item) => item !== q)].slice(0, 15));
  };

  const exportAsJSON = () => {
    if (!result || result.error || result.rows.length === 0) {
      toast.error("No result data to export");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result.rows, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sql_query_result_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Results exported as JSON");
  };

  const exportAsCSV = () => {
    if (!result || result.error || result.rows.length === 0) {
      toast.error("No result data to export");
      return;
    }
    const headers = result.columns.join(",");
    const csvRows = result.rows.map((row) =>
      result.columns.map((col) => JSON.stringify(row[col] ?? "")).join(",")
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...csvRows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", encodedUri);
    downloadAnchor.setAttribute("download", `sql_query_result_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Results exported as CSV");
  };

  return (
    <ToolPageWrapper
      toolSlug="sql-playground"
      toolName="SQL Playground"
      description="Write, test, and analyze SQL queries directly in your browser against simulated in-memory databases."
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Database Schema Browser & Presets */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Preset Queries */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <FileCode className="h-4 w-4 text-indigo-400" /> Quick Presets
              </span>
            </div>
            <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
              {PRESET_QUERIES.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(preset.query);
                    toast.success(`Loaded preset: ${preset.name}`);
                  }}
                  className="text-left text-xs bg-slate-950/60 hover:bg-slate-800 text-slate-300 px-3 py-2 rounded-lg border border-slate-800/80 hover:border-slate-700 transition-colors truncate"
                  title={preset.query}
                >
                  <div className="font-medium text-indigo-300">{preset.name}</div>
                  <div className="text-[10px] text-slate-400 truncate font-mono mt-0.5">{preset.query}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Database Tables */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 shadow-sm flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Database className="h-4 w-4 text-emerald-400" /> Database Schema
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                {tables.length} tables
              </span>
            </div>
            <div className="flex flex-col gap-3 overflow-y-auto max-h-[360px] pr-1">
              {tables.map((table) => (
                <div key={table.name} className="bg-slate-950/50 border border-slate-800 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5 font-mono">
                      <Table className="h-3.5 w-3.5 text-indigo-400" /> {table.name}
                    </span>
                    <button
                      onClick={() => {
                        setQuery(`SELECT * FROM ${table.name};`);
                      }}
                      className="text-[10px] bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 px-2 py-0.5 rounded transition-colors font-medium"
                    >
                      SELECT *
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {table.columns.map((col) => (
                      <span
                        key={col}
                        className="text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded"
                      >
                        {col}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Query Editor & Output Console */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Query Editor Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Terminal className="h-4 w-4 text-indigo-400" /> SQL Query Console
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuery("")}
                  className="text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear
                </button>
                <button
                  onClick={executeQuery}
                  className="text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg shadow-md transition-colors flex items-center gap-1.5"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Run Query
                </button>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter SQL statement here (e.g. SELECT * FROM users)..."
                rows={5}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-lg p-3 font-mono text-sm text-slate-200 placeholder-slate-600 resize-none leading-relaxed"
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    executeQuery();
                  }
                }}
              />
              <div className="absolute bottom-3 right-3 text-[10px] text-slate-500 font-mono pointer-events-none">
                Press Ctrl+Enter to execute
              </div>
            </div>
          </div>

          {/* Results / Tabs Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl flex flex-col shadow-sm flex-1 min-h-[320px]">
            {/* Tabs Header */}
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 bg-slate-900/50">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setActiveTab("results")}
                  className={`text-xs font-medium pb-1 border-b-2 transition-colors ${
                    activeTab === "results"
                      ? "border-indigo-500 text-indigo-400"
                      : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Query Results {result && !result.error && `(${result.rows.length})`}
                </button>
                <button
                  onClick={() => setActiveTab("history")}
                  className={`text-xs font-medium pb-1 border-b-2 transition-colors ${
                    activeTab === "history"
                      ? "border-indigo-500 text-indigo-400"
                      : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Query History ({history.length})
                </button>
              </div>

              {activeTab === "results" && result && !result.error && result.rows.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={exportAsJSON}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Download className="h-3 w-3" /> JSON
                  </button>
                  <button
                    onClick={exportAsCSV}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Download className="h-3 w-3" /> CSV
                  </button>
                </div>
              )}
            </div>

            {/* Tab Body */}
            <div className="p-4 flex-1 flex flex-col">
              {activeTab === "results" && (
                <div className="flex-1 flex flex-col">
                  {!result ? (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-500 text-xs gap-2">
                      <Terminal className="h-8 w-8 text-slate-600 mb-1 animate-pulse" />
                      <span>Run a SQL query above to inspect dataset outputs.</span>
                    </div>
                  ) : result.error ? (
                    <div className="bg-red-950/30 border border-red-900/50 rounded-lg p-4 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-red-400 text-xs font-semibold">
                        <AlertCircle className="h-4 w-4" /> Execution Error ({result.executionTimeMs}ms)
                      </div>
                      <pre className="text-xs font-mono text-red-300 whitespace-pre-wrap">{result.error}</pre>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 flex-1">
                      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Success • {result.rows.length} row(s) returned
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">Execution time: {result.executionTimeMs}ms</span>
                      </div>

                      <div className="border border-slate-800 rounded-lg overflow-x-auto max-h-[320px] bg-slate-950">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-slate-900 text-slate-300 uppercase text-[10px] tracking-wider sticky top-0 border-b border-slate-800">
                            <tr>
                              {result.columns.map((col, idx) => (
                                <th key={idx} className="px-4 py-2.5 font-semibold">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900">
                            {result.rows.length === 0 ? (
                              <tr>
                                <td colSpan={result.columns.length} className="px-4 py-8 text-center text-slate-500">
                                  No rows returned.
                                </td>
                              </tr>
                            ) : (
                              result.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-900/50 transition-colors">
                                  {result.columns.map((col, cIdx) => (
                                    <td key={cIdx} className="px-4 py-2 text-slate-300 whitespace-nowrap">
                                      {row[col] !== null && row[col] !== undefined ? String(row[col]) : <span className="text-slate-600 italic">NULL</span>}
                                    </td>
                                  ))}
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "history" && (
                <div className="flex flex-col gap-2 flex-1">
                  {history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-500 text-xs gap-2">
                      <RefreshCw className="h-6 w-6 text-slate-600 mb-1" />
                      <span>No query history recorded yet.</span>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">
                      {history.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex items-center justify-between gap-4 group hover:border-slate-700 transition-colors"
                        >
                          <span className="font-mono text-xs text-slate-300 truncate">{item}</span>
                          <button
                            onClick={() => {
                              setQuery(item);
                              setActiveTab("results");
                              toast.success("Query loaded into console");
                            }}
                            className="text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded transition-colors shrink-0 font-medium"
                          >
                            Load Query
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolPageWrapper>
  );
}
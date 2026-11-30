"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ToolPageWrapper } from "@/components/ToolPageWrapper";
import { useToolStore } from "@/store/useToolStore";
import toast from "react-hot-toast";
import { Terminal } from "lucide-react"; // Using Terminal icon as it's in the allowed list

interface QueryResult {
  columns?: string[];
  rows?: (string | number)[][];
  message?: string;
  error?: string;
}

// Mock SQL execution function
// In a real application, this would interact with a client-side SQL engine like sql.js-wasm
// or a backend API.
const executeMockSql = (query: string): QueryResult => {
  const lowerQuery = query.toLowerCase().trim();

  if (lowerQuery.includes("error")) {
    return { error: "Syntax error near 'ERROR'. Please check your query." };
  }

  // Mock schema for demonstration
  const mockUsersTable = {
    columns: ["id", "name", "email"],
    rows: [
      [1, "Alice", "alice@example.com"],
      [2, "Bob", "bob@example.com"],
      [3, "Charlie", "charlie@example.com"],
    ],
  };

  const mockProductsTable = {
    columns: ["product_id", "product_name", "price"],
    rows: [
      [101, "Laptop", 1200.00],
      [102, "Mouse", 25.00],
      [103, "Keyboard", 75.00],
    ],
  };

  if (lowerQuery.startsWith("select")) {
    if (lowerQuery.includes("from users")) {
      // Simple filtering for 'where' clause
      if (lowerQuery.includes("where id = 1")) {
        return {
          columns: mockUsersTable.columns,
          rows: [mockUsersTable.rows[0]],
        };
      }
      return mockUsersTable;
    }
    if (lowerQuery.includes("from products")) {
      return mockProductsTable;
    }
    // Generic select
    return {
      columns: ["column1", "column2"],
      rows: [
        ["valueA", "valueB"],
        ["valueC", "valueD"],
      ],
    };
  }

  if (
    lowerQuery.startsWith("insert") ||
    lowerQuery.startsWith("update") ||
    lowerQuery.startsWith("delete")
  ) {
    return { message: "Query executed successfully. (Mock: Rows affected: 1)" };
  }

  if (lowerQuery.startsWith("create table") || lowerQuery.startsWith("drop table")) {
    return { message: "Schema modified successfully. (Mock)" };
  }

  return { error: "Unsupported query type or syntax error. (Mock)" };
};

const defaultSql = `SELECT id, name, email FROM users;

-- Try these queries:
-- SELECT * FROM products;
-- SELECT id, name FROM users WHERE id = 1;
-- INSERT INTO users (name, email) VALUES ('David', 'david@example.com');
-- UPDATE users SET email = 'alice.smith@example.com' WHERE id = 1;
-- DELETE FROM users WHERE id = 3;
-- CREATE TABLE orders (order_id INTEGER PRIMARY KEY, user_id INTEGER, total REAL);
-- SELECT 'ERROR' FROM dual; -- To simulate an error
`;

export default function SqlPlaygroundPage() {
  const [sqlQuery, setSqlQuery] = useState<string>(defaultSql);
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { addToHistory } = useToolStore();

  const handleRunQuery = useCallback(() => {
    setIsLoading(true);
    setQueryResult(null); // Clear previous results
    addToHistory("sql-playground");

    // Simulate network delay or complex computation
    setTimeout(() => {
      const result = executeMockSql(sqlQuery);
      setQueryResult(result);
      setIsLoading(false);

      if (result.error) {
        toast.error(result.error);
      } else if (result.message) {
        toast.success(result.message);
      } else {
        toast.success("Query executed successfully!");
      }
    }, 500);
  }, [sqlQuery, addToHistory]);

  const handleResetSchema = useCallback(() => {
    // In a real scenario, this would re-initialize the database schema
    setQueryResult({ message: "Schema reset to default. (Mock)" });
    setSqlQuery(defaultSql);
    toast.success("Schema reset successfully!");
  }, []);

  return (
    <ToolPageWrapper
      toolSlug="sql-playground"
      toolName="SQL Playground"
      description="Execute and test SQL queries directly in your browser with an in-memory database."
    >
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* Query Input and Controls */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-md">
            <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" />
              SQL Query
            </h3>
            <textarea
              className="w-full h-64 bg-slate-900 border border-slate-700 rounded-md p-3 text-sm font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              placeholder="Enter your SQL query here..."
              spellCheck="false"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleRunQuery}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? "Running..." : "Run Query"}
              </button>
              <button
                onClick={handleResetSchema}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium py-2 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                Reset Schema (Mock)
              </button>
            </div>
          </div>

          {/* Mock Schema Info */}
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-md">
            <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <span className="text-indigo-400">i</span>
              Available Tables (Mock)
            </h3>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>
                <span className="font-mono text-indigo-300">users</span> (id INTEGER, name TEXT,
                email TEXT)
              </li>
              <li>
                <span className="font-mono text-indigo-300">products</span> (product_id INTEGER,
                product_name TEXT, price REAL)
              </li>
            </ul>
          </div>
        </div>

        {/* Query Results */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-md flex-1">
            <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400" />
              Results
            </h3>
            <div className="bg-slate-900 border border-slate-700 rounded-md p-3 min-h-[200px] max-h-[calc(100vh-300px)] overflow-auto text-sm text-slate-200 font-mono">
              {isLoading && (
                <div className="text-center text-slate-400 py-8">Loading results...</div>
              )}

              {!isLoading && queryResult?.error && (
                <div className="text-red-400 whitespace-pre-wrap">{queryResult.error}</div>
              )}

              {!isLoading && queryResult?.message && (
                <div className="text-emerald-400 whitespace-pre-wrap">{queryResult.message}</div>
              )}

              {!isLoading && queryResult?.columns && queryResult?.rows && (
                <table className="w-full text-left table-auto border-collapse">
                  <thead>
                    <tr className="bg-slate-700">
                      {queryResult.columns.map((col, index) => (
                        <th key={index} className="p-2 border border-slate-600 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResult.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={rowIndex % 2 === 0 ? "bg-slate-800" : "bg-slate-800/70"}
                      >
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="p-2 border border-slate-700">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {!isLoading && !queryResult && (
                <div className="text-center text-slate-500 py-8">
                  Run a query to see results here.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolPageWrapper>
  );
}
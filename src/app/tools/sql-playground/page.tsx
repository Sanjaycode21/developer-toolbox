'use client';

import React, { useState } from 'react';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { useToolStore } from '@/store/useToolStore';
import toast from 'react-hot-toast';
import { Terminal, Play, RotateCcw, Database } from 'lucide-react'; // Icons for UI

interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const MOCK_USERS_INITIAL: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];

const MOCK_PRODUCTS_INITIAL: Product[] = [
  { id: 101, name: 'Laptop', price: 1200 },
  { id: 102, name: 'Mouse', price: 25 },
  { id: 103, name: 'Keyboard', price: 75 },
];

const SQLPlaygroundPage: React.FC = () => {
  const [sqlQuery, setSqlQuery] = useState<string>('');
  const [queryResults, setQueryResults] = useState<any[] | null>(null);
  const [message, setMessage] = useState<string>('');
  const [currentMockUsers, setCurrentMockUsers] = useState<User[]>(MOCK_USERS_INITIAL);
  const [currentMockProducts, setCurrentMockProducts] = useState<Product[]>(MOCK_PRODUCTS_INITIAL);

  const { addToHistory } = useToolStore();

  const handleRunQuery = () => {
    addToHistory('sql-playground');
    setQueryResults(null);
    setMessage('');

    const queryLower = sqlQuery.trim().toLowerCase();

    if (!queryLower) {
      toast.error('Please enter an SQL query.');
      return;
    }

    try {
      if (queryLower.startsWith('select * from users')) {
        setQueryResults(currentMockUsers);
        setMessage(`Found ${currentMockUsers.length} rows in 'users' table.`);
        toast.success('Query executed successfully!');
      } else if (queryLower.startsWith('select * from products')) {
        setQueryResults(currentMockProducts);
        setMessage(`Found ${currentMockProducts.length} rows in 'products' table.`);
        toast.success('Query executed successfully!');
      } else if (queryLower.startsWith('insert into users')) {
        const match = sqlQuery.match(/insert into users \(name,\s*email\) values \('([^']+)',\s*'([^']+)'\);?/i);
        if (match) {
          const newId = Math.max(...currentMockUsers.map(u => u.id), 0) + 1; // Ensure newId is always greater than 0
          const newUser: User = { id: newId, name: match[1], email: match[2] };
          setCurrentMockUsers(prev => [...prev, newUser]);
          setMessage(`1 row inserted into 'users' table. New user ID: ${newId}`);
          toast.success('Insert query executed successfully!');
        } else {
          setMessage('Unsupported INSERT INTO users syntax. Try: INSERT INTO users (name, email) VALUES (\'Name\', \'email@example.com\');');
          toast.error('Invalid INSERT query syntax.');
        }
      } else if (queryLower.startsWith('update users')) {
        const match = sqlQuery.match(/update users set name='([^']+)' where id=(\d+);?/i);
        if (match) {
          const newName = match[1];
          const userId = parseInt(match[2], 10);
          let updated = false;
          setCurrentMockUsers(prev => prev.map(user => {
            if (user.id === userId) {
              updated = true;
              return { ...user, name: newName };
            }
            return user;
          }));
          if (updated) {
            setMessage(`1 row updated in 'users' table. User ID: ${userId}`);
            toast.success('Update query executed successfully!');
          } else {
            setMessage(`No user found with ID: ${userId}`);
            toast.error('Update query failed: User not found.');
          }
        } else {
          setMessage('Unsupported UPDATE users syntax. Try: UPDATE users SET name=\'New Name\' WHERE id=1;');
          toast.error('Invalid UPDATE query syntax.');
        }
      } else if (queryLower.startsWith('delete from users')) {
        const match = sqlQuery.match(/delete from users where id=(\d+);?/i);
        if (match) {
          const userId = parseInt(match[1], 10);
          const initialLength = currentMockUsers.length;
          setCurrentMockUsers(prev => prev.filter(user => user.id !== userId));
          if (currentMockUsers.length < initialLength) {
            setMessage(`1 row deleted from 'users' table. User ID: ${userId}`);
            toast.success('Delete query executed successfully!');
          } else {
            setMessage(`No user found with ID: ${userId}`);
            toast.error('Delete query failed: User not found.');
          }
        } else {
          setMessage('Unsupported DELETE FROM users syntax. Try: DELETE FROM users WHERE id=1;');
          toast.error('Invalid DELETE query syntax.');
        }
      }
      else {
        setMessage('This is a mock SQL playground. Only basic SELECT * FROM users/products, INSERT/UPDATE/DELETE users queries are supported for demonstration.');
        toast('Unsupported query for this mock playground.', { icon: '⚠️' });
      }
    } catch (e: any) {
      setMessage(`Error: ${e.message}`);
      toast.error(`Query execution failed: ${e.message}`);
    }
  };

  const handleResetData = () => {
    setCurrentMockUsers(MOCK_USERS_INITIAL);
    setCurrentMockProducts(MOCK_PRODUCTS_INITIAL);
    setQueryResults(null);
    setMessage('Mock database reset to initial state.');
    toast.success('Database reset successfully!');
  };

  const handleLoadExample = (exampleQuery: string) => {
    setSqlQuery(exampleQuery);
    toast.success('Example query loaded!');
  };

  const renderTable = (data: any[]) => {
    if (!data || data.length === 0) {
      return <p className="text-slate-400">No results to display.</p>;
    }

    const headers = Object.keys(data[0]);

    return (
      <div className="overflow-x-auto rounded-lg border border-slate-700">
        <table className="min-w-full divide-y divide-slate-700">
          <thead className="bg-slate-800">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-slate-800 transition-colors">
                {headers.map((header) => (
                  <td key={`${rowIndex}-${header}`} className="px-6 py-4 whitespace-nowrap text-sm text-slate-200">
                    {String(row[header])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <ToolPageWrapper
      toolSlug="sql-playground"
      toolName="SQL Playground"
      description="Experiment with SQL queries against a mock in-memory database."
    >
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* SQL Query Input */}
        <div className="flex-1 flex flex-col space-y-4">
          <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-400" /> SQL Query Input
          </h2>
          <textarea
            className="w-full flex-1 p-4 bg-slate-800 border border-slate-700 rounded-lg text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm resize-y min-h-[150px] lg:min-h-[300px]"
            placeholder={`-- Example Queries:\nSELECT * FROM users;\nSELECT * FROM products;\nINSERT INTO users (name, email) VALUES ('New User', 'new@example.com');\nUPDATE users SET name='Updated Name' WHERE id=1;\nDELETE FROM users WHERE id=1;`}
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            rows={10}
          />
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleRunQuery}
              className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-md"
            >
              <Play className="w-4 h-4" /> Run Query
            </button>
            <button
              onClick={handleResetData}
              className="flex items-center gap-2 px-5 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-lg transition-colors shadow-md"
            >
              <RotateCcw className="w-4 h-4" /> Reset Data
            </button>
            <div className="relative group">
              <button
                className="flex items-center gap-2 px-5 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-lg transition-colors shadow-md"
              >
                <Database className="w-4 h-4" /> Load Example
              </button>
              <div className="absolute left-0 mt-2 w-60 bg-slate-800 border border-slate-700 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 z-10 pointer-events-none group-hover:pointer-events-auto">
                <ul className="py-1">
                  <li>
                    <button
                      onClick={() => handleLoadExample('SELECT * FROM users;')}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      SELECT * FROM users;
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleLoadExample('SELECT * FROM products;')}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      SELECT * FROM products;
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleLoadExample('INSERT INTO users (name, email) VALUES (\'New User\', \'new@example.com\');')}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      INSERT INTO users...
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleLoadExample('UPDATE users SET name=\'Updated Name\' WHERE id=1;')}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      UPDATE users...
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleLoadExample('DELETE FROM users WHERE id=1;')}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      DELETE FROM users...
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Query Results */}
        <div className="flex-1 flex flex-col space-y-4">
          <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" /> Query Results
          </h2>
          <div className="flex-1 p-4 bg-slate-800 border border-slate-700 rounded-lg text-slate-50 font-mono text-sm overflow-auto min-h-[200px] lg:min-h-[300px]">
            {message && (
              <p className={`mb-4 ${message.startsWith('Error') ? 'text-red-400' : 'text-slate-300'}`}>
                {message}
              </p>
            )}
            {queryResults ? (
              renderTable(queryResults)
            ) : (
              !message && <p className="text-slate-400">Run a query to see results here.</p>
            )}
          </div>
        </div>
      </div>
    </ToolPageWrapper>
  );
};

export default SQLPlaygroundPage;
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminPage() {
    const [contacts, setContacts] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        async function fetchContacts() {
        try {
            const res = await fetch('/api/admin-contacts');
            if (res.status === 401) {
            // not logged in — redirect to home
            return router.replace('/');
            }
            if (!res.ok) throw new Error('Failed to fetch contacts');
            const data = await res.json();
            setContacts(data.contacts);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        }
        fetchContacts();
    }, [router]);

    return (
        <div className="admin-dashboard flex">
        {/* Sidebar */}
        <aside className="w-1/4 bg-gray-100 min-h-screen p-4">
            <h2 className="text-xl font-bold mb-6">Admin Menu</h2>
            <ul>
            <li className="mb-4">
                <button
                className={`w-full text-left p-2 rounded ${selected === null ? 'bg-blue-200' : ''}`}
                onClick={() => setSelected(null)}
                >
                Contact Queries
                </button>
            </li>
            </ul>
        </aside>

        {/* Main Content */}
        <main className="w-3/4 p-6">
            <h1 className="text-2xl font-bold mb-4">Contact Queries</h1>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && (
            <div>
                <table className="w-full border-collapse border">
                <thead>
                    <tr>
                    <th className="border p-2">Query Number</th>
                    <th className="border p-2">Name</th>
                    <th className="border p-2">Email</th>
                    <th className="border p-2">Phone</th>
                    <th className="border p-2">Subject</th>
                    <th className="border p-2">Message</th>
                    <th className="border p-2">Submitted At</th>
                    <th className="border p-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50">
                        <td className="border p-2">{c.id}</td>
                        <td className="border p-2">{c.name}</td>
                        <td className="border p-2">{c.email}</td>
                        <td className="border p-2">{c.phone}</td>
                        <td className="border p-2">{c.subject}</td>
                        <td className="border p-2 truncate max-w-xs">{c.message}</td>
                        <td className="border p-2">{new Date(c.createdAt).toLocaleString()}</td>
                        <td className="border p-2 text-center">
                        <button
                            onClick={() => setSelected(c)}
                            className="p-1 hover:text-blue-600"
                            title="View Details"
                        >
                            <i className="fa-solid fa-eye"></i>
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>

                {/* Detail Panel */}
                {selected && (
                <div className="mt-6 p-4 border rounded bg-white">
                    <h2 className="text-xl font-semibold mb-2">Query Details</h2>
                    <p><strong>Query Number:</strong> {selected.id}</p>
                    <p><strong>Name:</strong> {selected.name}</p>
                    <p><strong>Email:</strong> {selected.email}</p>
                    <p><strong>Phone:</strong> {selected.phone}</p>
                    <p><strong>Subject:</strong> {selected.subject}</p>
                    <p><strong>Message:</strong> {selected.message}</p>
                    <p><strong>Submitted At:</strong> {new Date(selected.createdAt).toLocaleString()}</p>
                    <button
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                    onClick={() => setSelected(null)}
                    >
                    Close
                    </button>
                </div>
                )}
            </div>
            )}
        </main>
        </div>
    );
}

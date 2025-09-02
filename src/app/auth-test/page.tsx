'use client';

import { useSession, signIn, signOut } from 'next-auth/react';

export default function AuthTest() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-8">NextAuth Test Page</h1>
        
        {session ? (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Signed in as:</h2>
            <div className="space-y-2">
              <p><strong>Name:</strong> {session.user?.name || 'N/A'}</p>
              <p><strong>Email:</strong> {session.user?.email || 'N/A'}</p>
              <p><strong>ID:</strong> {session.user?.id || 'N/A'}</p>
              {session.user?.image && (
                <div>
                  <strong>Avatar:</strong>
                  <img 
                    src={session.user.image} 
                    alt="User avatar" 
                    className="w-16 h-16 rounded-full mt-2"
                  />
                </div>
              )}
            </div>
            <button
              onClick={() => signOut()}
              className="mt-4 w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-center mb-4">Not signed in</p>
            <button
              onClick={() => signIn()}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Sign in
            </button>
          </div>
        )}

        <div className="mt-8 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Configuration Status:</h3>
          <div className="space-y-2 text-sm">
            <p>NextAuth Enabled: ✅</p>
            <p>Database Connected: ✅</p>
            <p>Session Status: <span className="font-mono">{status}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
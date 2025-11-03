import { useAuth } from '../store/auth.js';

export default function Profile() {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Profile</h1>
      <div className="space-y-2">
        <div><span className="text-gray-500">Email:</span> {user?.email}</div>
        <div className="text-sm text-gray-500">Your account is used to save comparisons and manage share links.</div>
      </div>
    </div>
  );
}



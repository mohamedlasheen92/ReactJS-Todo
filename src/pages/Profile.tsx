const Profile = () => {
  const dataStr = localStorage.getItem("loggedInUser");
  const userData = dataStr ? JSON.parse(dataStr) : null;
  const user = userData?.user;

  if (!user) {
    return <p className="text-center text-gray-500 dark:text-gray-400">No profile data found.</p>;
  }

  const initials = String(user.username).slice(0, 2).toUpperCase();
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "-";

  return (
    <div className="mx-auto mb-20 w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
      {/* Banner */}
      <div className="h-28 bg-indigo-100" />

      <div className="px-6 pb-8">
        {/* Avatar */}
        <div className="-mt-12 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-indigo-100 text-3xl font-bold text-indigo-700 shadow-md dark:border-gray-800 dark:bg-indigo-900 dark:text-indigo-200">
            {initials}
          </div>
        </div>

        {/* Name + email */}
        <h2 className="mt-4 text-center text-2xl font-bold capitalize text-gray-900 dark:text-white">
          {user.username}
        </h2>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">{user.email}</p>

        {/* Details */}
        <dl className="mt-6 divide-y divide-gray-100 rounded-lg border border-gray-100 dark:divide-gray-700 dark:border-gray-700">
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Username</dt>
            <dd className="text-sm font-semibold text-gray-900 dark:text-white">{user.username}</dd>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</dt>
            <dd className="truncate text-sm font-semibold text-gray-900 dark:text-white">{user.email}</dd>
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Member since</dt>
            <dd className="text-sm font-semibold text-gray-900 dark:text-white">{memberSince}</dd>
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</dt>
            <dd>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${user.confirmed
                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                  : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                  }`}
              >
                {user.confirmed ? "Confirmed" : "Not confirmed"}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default Profile;
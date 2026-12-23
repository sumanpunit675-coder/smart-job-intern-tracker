
const stats = [
  {
    title: "Companies Applied",
    value: 24,
    description: "Total applications",
    color: "blue",
  },
  {
    title: "Offers Received",
    value: 3,
    description: "Successfully selected",
    color: "green",
  },
  {
    title: "Interviews",
    value: 5,
    description: "Interview opportunities",
    color: "purple",
  },
  {
    title: "In Progress",
    value: 16,
    description: "Awaiting next step",
    color: "orange",
  },
];

const applications = [
  {
    company: "Google",
    role: "Software Engineer Intern",
    date: "10 Dec 2026",
    status: "Interview",
  },
  {
    company: "Microsoft",
    role: "Python Developer Intern",
    date: "09 Dec 2026",
    status: "Applied",
  },
  {
    company: "Amazon",
    role: "SDE Intern",
    date: "08 Dec 2026",
    status: "Selected",
  },
  {
    company: "Infosys",
    role: "Frontend Developer",
    date: "07 Dec 2026",
    status: "Rejected",
  },
];

function Dashboard() {
  const statusStyle = {
    Applied: "bg-blue-100 text-blue-700",
    Interview: "bg-purple-100 text-purple-700",
    Selected: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-8">

      {/* Dashboard Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back! Here's your job application overview.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-100"
          >
            <p className="text-slate-500 text-sm">
              {item.title}
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-3">
              {item.value}
            </h2>

            <p className="text-sm text-slate-400 mt-2">
              {item.description}
            </p>
          </div>
        ))}

      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100">

        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">
            Recent Applications
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Track your latest job applications.
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Role</th>
                <th className="p-4">Applied Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>

              {applications.map((item) => (
                <tr
                  key={item.company}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="p-4 font-semibold text-slate-700">
                    {item.company}
                  </td>

                  <td className="p-4 text-slate-600">
                    {item.role}
                  </td>

                  <td className="p-4 text-slate-500 text-sm">
                    {item.date}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;

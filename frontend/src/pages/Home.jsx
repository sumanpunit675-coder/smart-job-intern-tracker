
import { Link } from "react-router-dom";

const platforms = [
  {
    name: "LinkedIn",
    description: "Explore professional opportunities",
    url: "https://www.linkedin.com/jobs/",
    color: "bg-blue-600",
  },
  {
    name: "Internshala",
    description: "Find internships and fresher jobs",
    url: "https://internshala.com/",
    color: "bg-orange-500",
  },
  {
    name: "Naukri",
    description: "Discover jobs across industries",
    url: "https://www.naukri.com/",
    color: "bg-blue-700",
  },
  {
    name: "Indeed",
    description: "Search jobs and opportunities",
    url: "https://in.indeed.com/",
    color: "bg-sky-600",
  },
  {
    name: "Wellfound",
    description: "Find opportunities at startups",
    url: "https://wellfound.com/",
    color: "bg-slate-800",
  },
];

const features = [
  {
    number: "01",
    title: "Discover Opportunities",
    description:
      "Explore job and internship opportunities from different recruitment platforms.",
  },
  {
    number: "02",
    title: "Track Applications",
    description:
      "Keep your job applications organized and monitor their progress.",
  },
  {
    number: "03",
    title: "Manage Your Progress",
    description:
      "Understand your application journey from applying to getting selected.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="text-xl font-bold text-blue-700">
            Smart<span className="text-slate-800">Intern</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-blue-600">
              Home
            </a>
            <a href="#features" className="hover:text-blue-600">
              Features
            </a>
            <a href="#platforms" className="hover:text-blue-600">
              Job Platforms
            </a>
            <a href="#how-it-works" className="hover:text-blue-600">
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:block text-sm font-semibold hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">

          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Your Career Journey Starts Here
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-slate-900">
              Your Job Search.
              <span className="text-blue-600">
                {" "}One Smart Tracker.
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Discover opportunities, organize your applications
              and track your career progress from one place.
              Make your job search more organized and productive.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="bg-blue-600 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Start Tracking →
              </Link>

              <a
                href="#platforms"
                className="border border-slate-300 px-7 py-3.5 rounded-lg font-semibold hover:bg-white transition"
              >
                Explore Job Platforms
              </a>
            </div>

            <p className="mt-5 text-sm text-slate-500">
              Built for students, freshers and job seekers.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-6">

            <div className="flex justify-between items-center border-b pb-5">
              <div>
                <h2 className="font-bold text-xl">
                  Application Overview
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your career activity in one place
                </p>
              </div>

              <div className="bg-blue-100 text-blue-700 rounded-lg p-3">
                <span className="font-bold">SI</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">

              {[
                ["Applications", "Track all"],
                ["Interviews", "Monitor progress"],
                ["Offers", "Celebrate success"],
                ["Saved Jobs", "Keep organized"],
              ].map(([title, subtitle]) => (
                <div
                  key={title}
                  className="bg-slate-50 rounded-xl p-5 border border-slate-100"
                >
                  <p className="font-semibold text-slate-800">
                    {title}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    {subtitle}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-6 bg-blue-50 rounded-xl p-5">
              <p className="text-sm font-semibold text-blue-800">
                Stay organized. Stay focused.
              </p>
              <p className="text-sm text-blue-600 mt-2">
                Manage your job search journey with confidence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-blue-600 font-semibold">
              FEATURES
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything You Need to Manage Your Job Search
            </h2>

            <p className="text-slate-500 mt-4">
              Keep your opportunities and application journey organized.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7 mt-14">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="p-8 rounded-2xl border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition"
              >
                <span className="text-3xl font-bold text-blue-600">
                  {feature.number}
                </span>

                <h3 className="text-xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="text-slate-500 leading-relaxed mt-4">
                  {feature.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Job Platforms */}
      <section id="platforms" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-blue-600 font-semibold">
              FIND OPPORTUNITIES
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Explore Jobs Across Multiple Platforms
            </h2>

            <p className="text-slate-500 mt-4">
              Visit popular job and internship platforms to
              discover your next opportunity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition group"
              >
                <div className="flex items-center justify-between">

                  <div className={`${platform.color} text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg`}>
                    {platform.name.charAt(0)}
                  </div>

                  <span className="text-blue-600 text-xl group-hover:translate-x-1 transition">
                    ↗
                  </span>

                </div>

                <h3 className="text-xl font-bold mt-5">
                  {platform.name}
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  {platform.description}
                </p>

                <p className="text-sm text-blue-600 font-semibold mt-5">
                  Visit Platform →
                </p>

              </a>
            ))}

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">
            <p className="text-blue-600 font-semibold">
              SIMPLE PROCESS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              How Smart Intern Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mt-14 text-center">

            <div>
              <div className="mx-auto w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
                1
              </div>
              <h3 className="font-bold text-xl mt-5">
                Discover
              </h3>
              <p className="text-slate-500 mt-3">
                Find opportunities on different job platforms.
              </p>
            </div>

            <div>
              <div className="mx-auto w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
                2
              </div>
              <h3 className="font-bold text-xl mt-5">
                Apply & Track
              </h3>
              <p className="text-slate-500 mt-3">
                Record your applications and update their status.
              </p>
            </div>

            <div>
              <div className="mx-auto w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
                3
              </div>
              <h3 className="font-bold text-xl mt-5">
                Achieve
              </h3>
              <p className="text-slate-500 mt-3">
                Monitor your progress and move towards your career goals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Organize Your Career Journey?
          </h2>

          <p className="text-blue-100 mt-5">
            Start managing your job applications with Smart Intern.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-white text-blue-700 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition"
          >
            Create Your Account →
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row justify-between gap-8">

            <div>
              <h2 className="text-xl font-bold text-white">
                Smart Intern
              </h2>
              <p className="text-sm mt-3 max-w-sm text-slate-400">
                A smarter way to organize and track your
                job and internship applications.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#platforms" className="hover:text-white">Platforms</a>
              <Link to="/login" className="hover:text-white">Login</Link>
              <Link to="/register" className="hover:text-white">Register</Link>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-9 pt-6 text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} Smart Intern. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Home;

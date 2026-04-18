export default function DentalBlogHomepage() {
  const blogPosts = [
    {
      title: "How to Troubleshoot OpenDental Connection Problems",
      category: "OpenDental",
      excerpt:
        "Learn the most common reasons OpenDental cannot connect to the server, including SQL issues, network problems, and Windows firewall settings.",
    },
    {
      title: "Power Practice Imaging Errors Explained",
      category: "Power Practice",
      excerpt:
        "A practical guide to common DDE errors, imaging bridge problems, and ways to prevent ADSTRA or imaging software from failing.",
    },
    {
      title: "10 IT Problems Every Dental Clinic Has",
      category: "Dental IT",
      excerpt:
        "From printers and sensors to slow computers and broken backups, here are the most common issues you will see in real clinics.",
    },
    {
      title: "Best Backup Strategy for Small Dental Clinics",
      category: "Security",
      excerpt:
        "Protect your clinic from ransomware, hardware failure, and accidental deletion with a simple backup plan.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dental IT Support Hub</h1>
            <p className="text-slate-300 mt-1">
              Practical troubleshooting tips for dental clinics
            </p>
          </div>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#" className="hover:text-cyan-300 transition">Home</a>
            <a href="#" className="hover:text-cyan-300 transition">Blog</a>
            <a href="#" className="hover:text-cyan-300 transition">About</a>
            <a href="#" className="hover:text-cyan-300 transition">Contact</a>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-sm text-cyan-100 mb-4">
              Dental Clinic IT Blog
            </p>
            <h2 className="text-5xl font-bold leading-tight mb-6">
              Real-world IT help for dental clinics
            </h2>
            <p className="text-lg text-cyan-50 mb-8">
              Learn how to troubleshoot dental software, imaging systems,
              printers, networks, servers, backups, and everyday clinic IT
              problems.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Read Blog Posts
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-slate-900 transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Popular Topics</h3>
            <ul className="space-y-4 text-cyan-50">
              <li>• OpenDental troubleshooting</li>
              <li>• Power Practice and imaging errors</li>
              <li>• Printers and scanners not working</li>
              <li>• Dental sensor and x-ray issues</li>
              <li>• Network and Wi-Fi problems</li>
              <li>• Backup and cybersecurity tips</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-3xl font-bold">Latest Blog Posts</h3>
            <p className="text-slate-600 mt-2">
              Helpful articles you can start writing right away
            </p>
          </div>

          <input
            type="text"
            placeholder="Search blog posts..."
            className="border border-slate-300 rounded-2xl px-4 py-3 w-72 shadow-sm"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition border border-slate-100"
            >
              <span className="inline-block bg-cyan-100 text-cyan-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {post.category}
              </span>
              <h4 className="text-xl font-bold mb-3 leading-snug">
                {post.title}
              </h4>
              <p className="text-slate-600 text-sm mb-5">{post.excerpt}</p>
              <button className="font-semibold text-cyan-700 hover:text-cyan-900">
                Read More →
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className="text-3xl font-bold mb-4">
            Build trust with dental clinics
          </h3>
          <p className="text-slate-600 text-lg mb-8">
            Sharing real troubleshooting stories, setup guides, and IT advice
            can help clinics find you and see you as the expert.
          </p>

          <div className="bg-white rounded-3xl shadow-lg p-8 max-w-2xl mx-auto">
            <h4 className="text-2xl font-bold mb-3">Subscribe for Updates</h4>
            <p className="text-slate-600 mb-6">
              Get new dental IT articles and troubleshooting tips.
            </p>

            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-slate-300 rounded-2xl px-4 py-3"
              />
              <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-slate-700 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h5 className="text-white font-bold text-lg">Dental IT Support Hub</h5>
            <p className="text-sm mt-2">
              Helping dental clinics solve technology problems.
            </p>
          </div>

          <div className="text-sm">
            <p>Email: info@dentalitsupporthub.com</p>
            <p>Calgary, Alberta</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

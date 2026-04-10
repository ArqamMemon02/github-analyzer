import { useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const API = "http://192.168.0.158:5001/api";

const COLORS = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6"];

export default function App() {
  const [username, setUsername]   = useState("");
  const [data, setData]           = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [activeRepo, setActiveRepo] = useState(null);
  const [history, setHistory]     = useState([]);

  const analyze = async () => {
    if (!username.trim()) return;
    setLoading(true);
    setError("");
    setData(null);
    setActiveRepo(null);
    try {
      const res = await axios.get(`${API}/analyze/${username.trim()}`);
      setData(res.data);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
    setLoading(false);
  };

  const loadHistory = async () => {
    try {
      const res = await axios.get(`${API}/history`);
      setHistory(res.data);
    } catch {}
  };

  const languageData = data
    ? Object.entries(data.stats.languages).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#e2e8f0", fontFamily: "system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{ background: "#1e293b", borderBottom: "1px solid #334155", padding: "16px 32px", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "24px" }}>⚡</span>
        <span style={{ fontSize: "20px", fontWeight: "700", color: "#f1f5f9" }}>GitHub Analyzer</span>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px" }}>

        {/* Search */}
        <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", marginBottom: "24px", border: "1px solid #334155" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && analyze()}
              placeholder="Enter a GitHub username..."
              style={{
                flex: 1, padding: "12px 16px", borderRadius: "8px",
                background: "#0f172a", border: "1px solid #475569",
                color: "#f1f5f9", fontSize: "16px", outline: "none"
              }}
            />
            <button
              onClick={analyze}
              disabled={loading}
              style={{
                padding: "12px 28px", borderRadius: "8px", border: "none",
                background: loading ? "#475569" : "#6366f1", color: "white",
                fontSize: "16px", fontWeight: "600", cursor: loading ? "not-allowed" : "pointer"
              }}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ color: "#94a3b8", fontSize: "13px", marginRight: "4px" }}>Recent:</span>
              {[...new Set(history.map(h => h.username))].slice(0, 6).map(u => (
                <button key={u} onClick={() => { setUsername(u); }} style={{
                  padding: "4px 12px", borderRadius: "20px", border: "1px solid #475569",
                  background: "transparent", color: "#94a3b8", fontSize: "13px", cursor: "pointer"
                }}>{u}</button>
              ))}
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: "#450a0a", border: "1px solid #dc2626", borderRadius: "8px", padding: "16px", marginBottom: "24px", color: "#fca5a5" }}>
            {error}
          </div>
        )}

        {/* Results */}
        {data && (
          <>
            {/* Profile Card */}
            <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", marginBottom: "24px", border: "1px solid #334155", display: "flex", gap: "20px", alignItems: "center" }}>
              <img src={data.user.avatar} alt="avatar" style={{ width: "80px", height: "80px", borderRadius: "50%", border: "3px solid #6366f1" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "22px", fontWeight: "700", color: "#f1f5f9" }}>{data.user.name || data.user.username}</div>
                <div style={{ color: "#94a3b8", marginBottom: "8px" }}>@{data.user.username}</div>
                {data.user.bio && <div style={{ color: "#cbd5e1", fontSize: "14px" }}>{data.user.bio}</div>}
              </div>
              <div style={{ display: "flex", gap: "24px" }}>
                {[
                  { label: "Repos", value: data.stats.total_repos },
                  { label: "Stars", value: data.stats.total_stars },
                  { label: "Forks", value: data.stats.total_forks },
                  { label: "Followers", value: data.user.followers },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "24px", fontWeight: "700", color: "#6366f1" }}>{s.value}</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>

              {/* Language Pie */}
              <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", border: "1px solid #334155" }}>
                <div style={{ fontWeight: "600", marginBottom: "16px", color: "#f1f5f9" }}>Languages</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={languageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name }) => name}>
                      {languageData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Stars Bar */}
              <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", border: "1px solid #334155" }}>
                <div style={{ fontWeight: "600", marginBottom: "16px", color: "#f1f5f9" }}>Top Repos by Stars</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={[...data.repos].sort((a, b) => b.stars - a.stars).slice(0, 6)}>
                    <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155" }} />
                    <Bar dataKey="stars" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Repo List */}
            <div style={{ background: "#1e293b", borderRadius: "12px", padding: "24px", border: "1px solid #334155" }}>
              <div style={{ fontWeight: "600", marginBottom: "16px", color: "#f1f5f9" }}>Repositories</div>
              <div style={{ display: "grid", gap: "12px" }}>
                {data.repos.map(repo => (
                  <div key={repo.name}>
                    <div
                      onClick={() => setActiveRepo(activeRepo?.name === repo.name ? null : repo)}
                      style={{
                        padding: "16px", borderRadius: "8px", border: "1px solid #334155",
                        background: "#0f172a", cursor: "pointer",
                        display: "flex", justifyContent: "space-between", alignItems: "center"
                      }}
                    >
                      <div>
                        <a href={repo.url} target="_blank" rel="noreferrer"
                          style={{ color: "#6366f1", fontWeight: "600", textDecoration: "none" }}
                          onClick={e => e.stopPropagation()}>
                          {repo.name}
                        </a>
                        {repo.description && <div style={{ color: "#94a3b8", fontSize: "13px", marginTop: "4px" }}>{repo.description}</div>}
                      </div>
                      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                        {repo.language && <span style={{ background: "#1e293b", padding: "2px 10px", borderRadius: "12px", fontSize: "12px", border: "1px solid #475569" }}>{repo.language}</span>}
                        <span style={{ color: "#f59e0b", fontSize: "13px" }}>★ {repo.stars}</span>
                        <span style={{ color: "#94a3b8", fontSize: "13px" }}>⑂ {repo.forks}</span>
                        <span style={{ color: "#475569", fontSize: "12px" }}>{activeRepo?.name === repo.name ? "▲" : "▼"}</span>
                      </div>
                    </div>

                    {/* Commits Dropdown */}
                    {activeRepo?.name === repo.name && repo.commits.length > 0 && (
                      <div style={{ border: "1px solid #334155", borderTop: "none", borderRadius: "0 0 8px 8px", background: "#0f172a", padding: "12px" }}>
                        {repo.commits.map((c, i) => (
                          <div key={i} style={{ padding: "8px 0", borderBottom: i < repo.commits.length - 1 ? "1px solid #1e293b" : "none", display: "flex", gap: "12px" }}>
                            <span style={{ color: "#6366f1", fontFamily: "monospace", fontSize: "12px", minWidth: "55px" }}>{c.sha}</span>
                            <span style={{ color: "#cbd5e1", fontSize: "13px", flex: 1 }}>{c.message}</span>
                            <span style={{ color: "#64748b", fontSize: "12px", whiteSpace: "nowrap" }}>{c.author}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

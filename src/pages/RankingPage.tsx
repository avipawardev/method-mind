import { useEffect, useState } from "react";

type RankRow = {
  rank: number;
  username: string;
  name: string;
  marks: number;
  title: string;
  bot: boolean;
  you?: boolean;
};

export function RankingPage() {
  const [rows, setRows] = useState<RankRow[] | null>(null);
  const [weekly, setWeekly] = useState<RankRow[]>([]);
  const [board, setBoard] = useState<"all" | "week">("all");
  const [error, setError] = useState("");

  useEffect(() => {
    let gone = false;
    void fetch("/api/ranking", { credentials: "same-origin" })
      .then(async (response) => {
        const body = (await response.json()) as { rows?: RankRow[]; weekly?: RankRow[]; error?: string };
        if (body.weekly) setWeekly(body.weekly);
        if (!response.ok || !body.rows) throw new Error(body.error || "The ranking could not be loaded.");
        return body.rows;
      })
      .then((next) => {
        if (!gone) setRows(next);
      })
      .catch((reason: unknown) => {
        if (!gone) setError(reason instanceof Error ? reason.message : "The ranking could not be loaded.");
      });
    return () => {
      gone = true;
    };
  }, []);

  const yours = rows?.find((row) => row.you);

  return (
    <article>
      <p className="kicker">Ranking</p>
      <h1>
        Marks set the <span className="green">rank</span>
      </h1>
      <p className="muted" style={{ maxWidth: 680 }}>
        Students are ordered by marks. A question is 10, an assignment is 25, and a finished session adds 40.
      </p>
      {yours ? (
        <p className="reward-next">
          You are rank {yours.rank} with {yours.marks.toLocaleString()} marks, {yours.title}.
        </p>
      ) : null}
      {error ? <p className="auth-error">{error}</p> : null}
      <div className="btn-row" style={{ marginTop: 12 }}>
        <button className={board === "all" ? "btn-green" : "btn-ghost"} onClick={() => setBoard("all")}>
          All time
        </button>
        <button className={board === "week" ? "btn-green" : "btn-ghost"} onClick={() => setBoard("week")}>
          This week
        </button>
      </div>
      {rows && (board === "all" ? rows : weekly).length === 0 ? <p className="muted">No students are on this board yet.</p> : null}
      {rows ? (
        <div className="card rank-card">
          <table className="rank-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>Title</th>
                <th>Marks</th>
              </tr>
            </thead>
            <tbody>
              {(board === "all" ? rows : weekly).map((row) => (
                <tr key={`${row.bot ? "bot" : "user"}-${row.username}`} className={row.you ? "you" : ""}>
                  <td>{row.rank}</td>
                  <td>
                    <b>{row.name}</b>
                    <span className="faint"> @{row.username}</span>
                    {row.you ? <span className="rank-you">You</span> : null}
                  </td>
                  <td>{row.title}</td>
                  <td>{row.marks.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : error ? null : (
        <p className="muted">Loading the ranking…</p>
      )}
    </article>
  );
}

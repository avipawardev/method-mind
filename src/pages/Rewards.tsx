import { Link } from "react-router-dom";
import { rewardsFor } from "../lib/rewards";
import { useStore } from "../lib/store";

export function RewardPanel({ compact = false }: { compact?: boolean }) {
  const { state } = useStore();
  const reward = rewardsFor(state);
  const earned = reward.badges.filter((badge) => badge.earned);
  return (
    <section className={`card reward ${compact ? "compact" : ""}`}>
      <div className="reward-top">
        <div>
          <div className="kicker">Rewards</div>
          <b>{reward.marks.toLocaleString()}</b>
          <div className="faint">{reward.title}</div>
        </div>
        <p>
          {reward.nextTitle
            ? `${reward.marksToNext} marks to ${reward.nextTitle}. A question is 10, an assignment is 25, and a finished session is 40 more.`
            : "You have reached Method. A question is still 10, and an assignment is still 25."}
        </p>
      </div>
      <div className="bar" aria-hidden="true">
        <span style={{ width: `${Math.round(reward.progress * 100)}%` }} />
      </div>
      {compact ? null : (
        <>
          <div className="reward-badges">
            {earned.map((badge) => (
              <span key={badge.id} className="reward-badge on">
                {badge.title}
              </span>
            ))}
            {reward.nextBadge ? <span className="reward-badge next">{reward.nextBadge.title}</span> : null}
          </div>
          {reward.nextBadge ? <p className="faint reward-next">Next reward: {reward.nextBadge.detail}</p> : <p className="faint reward-next">Every reward on the board is yours.</p>}
        </>
      )}
      <Link to="/learn/ranking" className="text-link">
        See the ranking
      </Link>
    </section>
  );
}

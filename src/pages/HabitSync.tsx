import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { freezesToApply } from "../lib/habit";
import { habitOf, useStore } from "../lib/store";

const titles: [string, string][] = [
  ["/learn/python/", "Python lesson"],
  ["/learn/javascript/", "JavaScript lesson"],
  ["/learn/algorithms/", "Algorithms lesson"],
  ["/learn/practice/", "DSA practice"],
  ["/learn/aptitude/", "Aptitude chapter"],
  ["/learn/sheet/", "DSA sheet"],
];

export function HabitSync() {
  const { state, applyFreezes, rememberPlace } = useStore();
  const { pathname } = useLocation();

  useEffect(() => {
    const habit = habitOf(state);
    const days = freezesToApply(state.activity, habit.freezes);
    if (days.length > 0) applyFreezes(days);
  }, [applyFreezes, state]);

  useEffect(() => {
    const match = titles.find(([prefix]) => pathname.startsWith(prefix) && pathname !== prefix.slice(0, -1));
    if (!match) return;
    if (pathname.includes("/pad")) return;
    rememberPlace(pathname, match[1]);
  }, [pathname, rememberPlace]);

  return null;
}

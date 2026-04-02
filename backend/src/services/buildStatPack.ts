import type { NormalizedProp } from "../types/prop.js";

export function buildHints(prop: NormalizedProp): string[] {
  const market = prop.market.toLowerCase();
  const hints: string[] = [];

  if (prop.sport === "nba") {
    if (market.includes("point")) {
      hints.push("Show points, last 5/10 scoring, minutes, usage, FGA, 3PA, FTA.");
      hints.push("Check teammate absences that increase shot volume or on-ball role.");
    } else if (market.includes("assist")) {
      hints.push("Show assists, potential assists, touches, time of possession, teammate shooting context.");
      hints.push("Check lead-ballhandler role and teammate-out playmaking bump.");
    } else if (market.includes("rebound")) {
      hints.push("Show rebounds, rebound chances, minutes, frontcourt injuries, opponent rebound allowance.");
      hints.push("Check likely script and missing bigs on either side.");
    } else if (market.includes("three") || market.includes("3")) {
      hints.push("Show 3PM/3PA, catch-and-shoot volume, role stability, matchup against perimeter defense.");
    }
  }

  if (prop.sport === "nhl") {
    if (market.includes("shot")) {
      hints.push("Show SOG, shot attempts, TOI, line role, PP unit, opponent shot suppression.");
    } else if (market.includes("save")) {
      hints.push("Show projected shots against, starter confirmation, team defense, opponent shot generation.");
    } else if (market.includes("assist")) {
      hints.push("Show assists, line role, PP unit, linemates, recent creation profile.");
    } else if (market.includes("point")) {
      hints.push("Show points, line role, PP unit, recent production, event-path fit.");
    } else if (market.includes("goal")) {
      hints.push("Show goals, shot volume, finisher role, PP usage, opponent scoring suppression.");
    }
  }

  if (hints.length === 0) {
    hints.push("Review role, recent form, matchup environment, and teammate availability.");
  }

  return hints;
}

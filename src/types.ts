export interface Odds {
  "1": number;
  "X": number;
  "2": number;
}

export interface LiveEvent {
  id: string;
  sport: string;
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  time: string;
  odds: Odds;
}

export interface BetSelection {
  eventId: string;
  team1: string;
  team2: string;
  selection: "1" | "X" | "2";
  odds: number;
}

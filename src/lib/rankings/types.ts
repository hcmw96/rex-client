export type RankingsJson = Record<string, number | RankingEntry>;

export interface RankingEntry {
  position?: number;
  url?: string;
}

export interface RankingRow {
  id: string;
  client_id: string;
  date: string | null;
  created_at: string;
  keywords_ranking: number;
  in_top_10: number;
  in_top_3: number;
  rankings_json: RankingsJson;
  analysis: string | null;
}

export interface KeywordTableRow {
  keyword: string;
  position: number | null;
  change: number | null;
  trend: (number | null)[];
  pageUrl?: string;
}

export interface RankingsPageData {
  latestDate: string | null;
  latestDateLabel: string;
  analysis: string | null;
  keywordsTracked: number;
  inTop10: number;
  inTop3: number;
  inTop10Delta: number | null;
  inTop3Delta: number | null;
  rows: KeywordTableRow[];
  showPageColumn: boolean;
}

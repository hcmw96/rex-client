export type ReportStatus = "draft" | "sent";
export type RexActionStatus = "pending" | "completed";

export interface MonthlyReport {
  id: string;
  client_id: string;
  month: string;
  narrative: string;
  status: ReportStatus;
  sent_at: string | null;
  pdf_url: string | null;
  created_at: string;
}

export interface MonthProgress {
  monthLabel: string;
  year: number;
  month: number;
  totalTasks: number;
  completedTasks: number;
  summaryLine: string;
}

export interface ReportsPageData {
  businessName: string;
  monthProgress: MonthProgress;
  reports: MonthlyReport[];
}

import type { DashboardSession, DashboardSessionStat, DashboardOverallStats } from "@/utils/queries";

export type Interview = DashboardSession;

export type SessionStat = DashboardSessionStat;

export type OverallStats = DashboardOverallStats;

export type Tab = "overview" | "history" | "skills";

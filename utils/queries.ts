import { currentUser } from "@clerk/nextjs/server";
import db from "@/utils/db";
import { UserAnswer, mockInterview } from "@/utils/schema";
import { eq, and, inArray, desc } from "drizzle-orm";

export interface DashboardSession {
    id: number;
    mockId: string;
    jobPosition: string;
    jobDesc: string;
    jobExperience: string;
    status: string;
    createdAt: Date;
}

export interface DashboardSessionStat {
    answeredCount: number;
    questionCount: number;
    avgRating: number | null;
}

export interface DashboardOverallStats {
    totalSessions: number;
    completedSessions: number;
    totalQuestions: number;
    answeredCount: number;
    ratedCount: number;
    avgRating: number | null;
}

export interface DashboardData {
    sessions: DashboardSession[];
    sessionStats: Record<string, DashboardSessionStat>;
    overall: DashboardOverallStats;
}

function parseRating(rating: string | null): number | null {
    if (!rating) return null;
    const value = Number(rating.split("/")[0]);
    if (!Number.isFinite(value)) return null;
    return Math.min(10, Math.max(0, value));
}

function countQuestions(jsonMockResp: string): number {
    try {
        const parsed = JSON.parse(jsonMockResp);
        return Array.isArray(parsed?.questions) ? parsed.questions.length : 0;
    } catch {
        return 0;
    }
}

export async function getDashboardData(email: string): Promise<DashboardData> {
    const sessions = await db
        .select()
        .from(mockInterview)
        .where(eq(mockInterview.createdBy, email))
        .orderBy(desc(mockInterview.id));

    const mockIds = sessions.map((session) => session.mockId);

    const answers =
        mockIds.length > 0
            ? await db
                  .select({
                      mockIdRef: UserAnswer.mockIdRef,
                      rating: UserAnswer.rating,
                  })
                  .from(UserAnswer)
                  .where(inArray(UserAnswer.mockIdRef, mockIds))
            : [];

    const sessionStats: Record<string, DashboardSessionStat> = {};
    for (const session of sessions) {
        sessionStats[session.mockId] = {
            answeredCount: 0,
            questionCount: countQuestions(session.jsonMockResp),
            avgRating: null,
        };
    }

    let allRatingsSum = 0;
    let ratedCount = 0;

    for (const answer of answers) {
        const stat = sessionStats[answer.mockIdRef];
        if (!stat) continue;

        stat.answeredCount += 1;

        const ratingValue = parseRating(answer.rating);
        if (ratingValue !== null) {
            allRatingsSum += ratingValue;
            ratedCount += 1;
        }
    }

    for (const session of sessions) {
        const stat = sessionStats[session.mockId];
        const sessionRatings = answers
            .filter((answer) => answer.mockIdRef === session.mockId)
            .map((answer) => parseRating(answer.rating))
            .filter((value): value is number => value !== null);

        stat.avgRating =
            sessionRatings.length > 0
                ? Math.round(
                      (sessionRatings.reduce((sum, value) => sum + value, 0) /
                          sessionRatings.length) *
                          10
                  ) / 10
                : null;
    }

    const overall: DashboardOverallStats = {
        totalSessions: sessions.length,
        completedSessions: sessions.filter(
            (session) => session.status === "completed"
        ).length,
        totalQuestions: sessions.reduce(
            (sum, session) => sum + sessionStats[session.mockId].questionCount,
            0
        ),
        answeredCount: answers.length,
        ratedCount,
        avgRating:
            ratedCount > 0
                ? Math.round((allRatingsSum / ratedCount) * 10) / 10
                : null,
    };

    return {
        sessions: sessions.map((session) => ({
            id: session.id,
            mockId: session.mockId,
            jobPosition: session.jobPosition,
            jobDesc: session.jobDesc,
            jobExperience: session.jobExperience,
            status: session.status,
            createdAt: session.createdAt,
        })),
        sessionStats,
        overall,
    };
}

export async function getInterviewDetails(mockId: string) {
    try {
        const user = await currentUser();
        const email = user?.primaryEmailAddress?.emailAddress;

        if (!email) {
            throw new Error("Unauthorized");
        }
        const data = await db
            .select()
            .from(mockInterview)
            .where(
                and(
                    eq(mockInterview.mockId, mockId),
                    eq(mockInterview.createdBy, email)
                )
            );

        if (!data || data.length === 0) {
            return null;
        }

        const interview = data[0];
        const result = {
            ...interview,
            createdAt: interview.createdAt.toISOString()
        };
        console.log("getInterviewDetails returning:", result);
        return result;
    } catch (error: unknown) {
        console.error("getInterviewDetails error:", error);
        throw new Error(`Failed to fetch interview details: ${error instanceof Error ? error.message : error}`);
    }
}

export async function getFeedback(mockIdRef: string) {
    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;

    if (!email) {
        throw new Error("Unauthorized");
    }

    // Verify ownership before proceeding
    const ownershipCheck = await db
        .select()
        .from(mockInterview)
        .where(
            and(
                eq(mockInterview.mockId, mockIdRef),
                eq(mockInterview.createdBy, email)
            )
        );

    if (!ownershipCheck || ownershipCheck.length === 0) {
        throw new Error("Not found or access denied");
    }

    const data = await db
        .select()
        .from(UserAnswer)
        .where(eq(UserAnswer.mockIdRef, mockIdRef))
        .orderBy(UserAnswer.id);

    return data.map(item => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
    }));
}

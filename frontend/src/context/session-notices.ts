import type { SessionNotice } from "@/types/session";

type NoticeStatus = "hidden" | "shown" | "dismissed";

export type NoticeStatuses = Record<SessionNotice, NoticeStatus>;

export interface NoticeAction {
  type: "raised" | "dismissed";
  notice: SessionNotice;
}

/** Each notice appears once. After it is dismissed, raising it again has no effect. */
export function noticeReducer(
  statuses: NoticeStatuses,
  { type, notice }: NoticeAction,
): NoticeStatuses {
  if (type === "dismissed") {
    return { ...statuses, [notice]: "dismissed" };
  }

  return statuses[notice] === "hidden"
    ? { ...statuses, [notice]: "shown" }
    : statuses;
}

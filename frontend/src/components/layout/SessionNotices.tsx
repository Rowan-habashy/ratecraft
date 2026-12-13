import { Message } from "@/components/ui/message";
import type { SessionNotice } from "@/types/session";

const NOTICE_TEXTS: Record<SessionNotice, { title: string; text: string }> = {
  "session-not-restored": {
    title: "Your session could not be restored",
    text: "The saved figures were damaged and have been removed. You can start again.",
  },
  "progress-not-saved": {
    title: "Your progress will not survive a refresh",
    text: "This browser does not let RateCraft keep your figures. Everything else works, but keep this tab open and do not reload the page.",
  },
};

interface SessionNoticesProps {
  notices: SessionNotice[];
  onDismiss: (notice: SessionNotice) => void;
}

export function SessionNotices({ notices, onDismiss }: SessionNoticesProps) {
  return notices.map((notice) => (
    <div key={notice} className="mb-6">
      <Message
        variant="information"
        title={NOTICE_TEXTS[notice].title}
        onDismiss={() => onDismiss(notice)}
      >
        <p>{NOTICE_TEXTS[notice].text}</p>
      </Message>
    </div>
  ));
}

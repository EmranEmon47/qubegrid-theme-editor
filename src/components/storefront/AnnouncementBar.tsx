export function AnnouncementBar({ text }: { text: string }) {
  return <div className="store-announcement"><span className="announcement-mark" aria-hidden="true">◈</span><span>{text}</span><span className="announcement-mark" aria-hidden="true">◈</span></div>;
}

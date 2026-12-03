import { site } from "@/site";

export function ContactLine() {
  if (!site.contactEmail) return <span className="muted">등록 예정</span>;
  return <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
}

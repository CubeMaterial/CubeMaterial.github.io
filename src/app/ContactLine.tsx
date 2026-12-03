export function ContactLine({ email }: { email: string }) {
  if (!email) return <span className="muted">등록 예정</span>;
  return <a href={`mailto:${email}`}>{email}</a>;
}

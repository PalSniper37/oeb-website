import Link from "next/link";

export function StatusCard({
  variant,
  eyebrow,
  heading,
  message,
  linkLabel,
  linkHref = "/"
}: {
  variant: string;
  eyebrow: string;
  heading: string;
  message: string;
  linkLabel: string;
  linkHref?: string;
}) {
  return (
    <main className={`status-page ${variant}-page`}>
      <div className="status-card">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{heading}</h1>
        <p>{message}</p>
        <Link className="button primary-button" href={linkHref}>
          {linkLabel}
        </Link>
      </div>
    </main>
  );
}

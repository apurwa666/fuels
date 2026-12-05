// FuelMails social profiles, as linked from the previous site.
// Shared by the homepage (contact section and footer) and the case study footer.
// Styles: .social in public/css/responsive.css.

const PROFILES = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/fuel-mails/',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/fuelmails/',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <path d="M17.5 6.5h.01"></path>
      </>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61592075892291',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>,
  },
];

export function SocialLinks({ label = 'FuelMails on social media' }: { label?: string }) {
  return (
    <ul className="social" aria-label={label}>
      {PROFILES.map((p) => (
        <li key={p.name}>
          <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`FuelMails on ${p.name}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {p.icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

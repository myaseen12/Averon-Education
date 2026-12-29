/**
 * High-fidelity, scalable SVG brand icons for WhatsApp, Facebook, and YouTube.
 * Complies with official brand guidelines without using generic emojis.
 */

export function WhatsAppIcon({ className = 'size-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.44 19.65L5.27 16.61L5.07 16.3C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM9.05 7.47C8.84 7.47 8.5 7.55 8.21 7.86C7.92 8.18 7.1 8.94 7.1 10.5C7.1 12.06 8.23 13.56 8.39 13.77C8.55 13.98 10.61 17.15 13.76 18.51C14.51 18.83 15.09 19.02 15.55 19.17C16.31 19.41 17 19.38 17.54 19.3C18.15 19.21 19.41 18.54 19.67 17.8C19.93 17.07 19.93 16.44 19.85 16.31C19.77 16.18 19.56 16.1 19.25 15.94C18.94 15.79 17.41 15.03 17.13 14.93C16.84 14.82 16.63 14.77 16.42 15.09C16.21 15.4 15.61 16.1 15.42 16.31C15.24 16.52 15.05 16.54 14.74 16.39C14.43 16.23 13.43 15.9 12.24 14.84C11.31 14.01 10.68 12.99 10.5 12.68C10.32 12.37 10.48 12.2 10.63 12.05C10.77 11.91 10.94 11.68 11.1 11.5C11.26 11.32 11.31 11.19 11.41 10.98C11.52 10.77 11.46 10.59 11.38 10.43C11.31 10.28 10.68 8.74 10.42 8.11C10.17 7.5 9.92 7.58 9.73 7.57C9.55 7.56 9.34 7.47 9.05 7.47Z" />
    </svg>
  )
}

export function WhatsAppCommunityIcon({ className = 'size-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export function FacebookIcon({ className = 'size-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  )
}

export function YouTubeIcon({ className = 'size-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

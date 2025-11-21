import Link from 'next/link';
import { container, heading, description, link } from './not-found.css';

export default function NotFound() {
  return (
    <div className={container}>
      <h1 className={heading}>404 - Page Not Found</h1>
      <p className={description}>
        Sorry, the page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link href="/" className={link}>
        Go back home
      </Link>
    </div>
  );
}

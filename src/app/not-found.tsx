import { redirect } from 'next/navigation';

// The site has two pages; anything else goes back to the home page.
export default function NotFound() {
  redirect('/');
}

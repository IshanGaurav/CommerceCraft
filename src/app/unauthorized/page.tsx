import { redirect } from 'next/navigation';

export default function UnauthorizedAliasPage() {
  redirect('/access-denied');
}

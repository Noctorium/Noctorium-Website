import { latestRelease } from '@/lib/release';

/** noctorium.xyz/tv: the newest APK for TVs, short enough to type with a remote. */
export async function GET(request: Request) {
  const release = await latestRelease();
  return Response.redirect(release?.direct.androidTv?.url ?? new URL('/download#android', request.url), 302);
}

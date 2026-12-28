/**
 * Writes releases.json: every published release of this repository, and which one is latest.
 *
 * costlike.com and app.costlike.com read that file instead of GitHub's API, which allows
 * only 60 requests an hour without a key. The fields keep the names the API gives them.
 *
 * A release that was first published elsewhere carries its own date in its notes, as
 * <!-- published: 2026-10-15T12:51:49Z -->. GitHub has no way to set one.
 */
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const PUBLISHED = /<!--\s*published:\s*(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ)\s*-->\s*/

export function index(releases, latestTag) {
  return {
    format: 1,
    latest: latestTag ?? null,
    releases: releases
      .filter((r) => !r.draft)
      .map((r) => ({
        id: r.id,
        tag_name: r.tag_name,
        name: r.name,
        draft: false,
        prerelease: r.prerelease,
        published_at: PUBLISHED.exec(r.body ?? '')?.[1] ?? r.published_at,
        body: (r.body ?? '').replace(PUBLISHED, ''),
        assets: r.assets
          .filter((a) => a.state === 'uploaded')
          .map((a) => ({ id: a.id, name: a.name, size: a.size, digest: a.digest ?? null, state: a.state }))
      }))
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
  }
}

async function github(path) {
  const res = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}${path}`, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`GitHub ${path} answered ${res.status}`)
  return res.json()
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const releases = []
  for (let page = 1; ; page++) {
    const some = await github(`/releases?per_page=100&page=${page}`)
    if (!some) throw new Error('the releases cannot be read')
    releases.push(...some)
    if (some.length < 100) break
  }
  const latest = await github('/releases/latest')
  writeFileSync('releases.json', JSON.stringify(index(releases, latest?.tag_name), null, 1) + '\n')
}

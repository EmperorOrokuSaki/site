import { getWritingEntries } from '$lib/server/posts';

export async function load() {
	return { posts: getWritingEntries() };
}

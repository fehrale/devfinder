export async function getUserByUsername(username) {
    const resp = await fetch(`https://api.github.com/users/${username}`);
    if (!resp.ok) {
        if (resp.status === 404) {
            throw new Error('No results');
        }
        if (resp.status === 403) {
            throw new Error('Rate limit exceeded');
        }
        throw new Error('Something went wrong');
    }
    return resp.json();
}
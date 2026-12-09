export async function connectAPI(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Requested failed with status: ${response.status}`);
        } else {
            return await response.json();
        }
    } catch (error) {
        console.error(error)
    }
}
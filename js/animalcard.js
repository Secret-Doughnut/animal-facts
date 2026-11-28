

export async function catData() {
    try {
        const response = await fetch("https://catfact.ninja/facts?max_length=999&limit=333");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}
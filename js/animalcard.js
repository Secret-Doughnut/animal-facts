

export async function axolotlData() {
    try {
        const response = await fetch("https://theaxolotlapi.netlify.app/", {
            method: "POST"
        });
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
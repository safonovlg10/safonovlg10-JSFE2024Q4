const getData = async () => {
    try {
        const res = await fetch('./gifts.json');
        const data = await res.json();
        return data;
    } catch (error) {
        console.log(error);
    }
}

export const Data = await getData();

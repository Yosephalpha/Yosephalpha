
const getData = async () => {
    const url = "https://restcountries.com/v3.1/all";
    try {
        let res = await fetch(url);
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        let data = await res.json();
        console.log(data[20].name.common);
        console.log(data[100].name.common);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
getData()


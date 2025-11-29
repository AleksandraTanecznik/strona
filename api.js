/**
 * 
 * 
 */

// Symulacja API biura podróży
const travelAPI = {
    /**
     * Metoda asynchroniczna służąca do pobierania listy dostępnych hoteli.
     * @async
     * @function fetchHotels
     * @memberof travelAPI
     * @returns {Promise<Array<Object>>} Promise z listą hoteli. Każdy hotel jest reprezentowany jako obiekt zawierający id, nazwę i cenę.
     */
    fetchHotels: () => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve([{ id: 1, name: 'Hotel A', price: 200 }, { id: 2, name: 'Hotel B', price: 300 }]);
            }, 3000);
        });
    }
};

// Funkcja do pobierania danych podróży
/**
 * Funkcja asynchroniczna do pobierania danych podróży.
 * @async
 * @function fetchTravelData
 * @throws {Error} Błąd pobierania danych.
 * @returns {Promise<Object>} Promise z obiektem zawierającym dane podróży, w tym listę hoteli.
 */
async function fetchTravelData() {
    try {
        const [hotels] = await Promise.all([travelAPI.fetchHotels()]);
        return { hotels };
    } catch (error) {
        throw new Error("Błąd pobierania danych: " + error);
    }
}

// Obsługa kliknięcia na zdjęcie
/**
 * Obsługa kliknięcia na zdjęcie.
 * @function
 * @callback triggerClickCallback
 * @returns {void}
 */
document.getElementById('trigger').addEventListener('click', async () => {
    try {
        const data = await fetchTravelData();
        displayModal(data);
    } catch (error) {
        console.error(error);
    }
});

// Funkcja do wyświetlania danych
/**
 * Funkcja do wyświetlania danych podróży w modalu.
 * @function
 * @param {Object} data - Obiekt zawierający dane podróży, w tym listę hoteli.
 * @returns {void}
 */
function displayModal(data) {
    const popup = document.getElementById('popup');       

    const hotelsList = document.createElement('ul');
    hotelsList.innerHTML = '<h2>Polecane hotele</h2>';
    data.hotels.forEach(hotel => {
        const hotelItem = document.createElement('li');
        hotelItem.textContent = `Nazwa: ${hotel.name}, Cena za noc: ${hotel.price}`;
        hotelsList.appendChild(hotelItem);
    });
    popup.appendChild(hotelsList);

    popup.style.display = 'block'; // Wyświetlenie modala
}

/**
 * Funkcja wywoływana, gdy dokument HTML został całkowicie załadowany i przetworzony.
 * @callback domContentLoadedCallback
 * @returns {void}
 */

/**
 * Funkcja obsługująca kliknięcie na element z klasą "animacja", przełączając na nim klasę 'active'.
 * @callback animacjaClickCallback
 * @returns {void}
 */

/**
 * Obsługuje zdarzenie DOMContentLoaded, które występuje, gdy dokument HTML został całkowicie załadowany i przetworzony, bez czekania na wczytanie obrazów i stylów.
 * @function
 * @param {domContentLoadedCallback} listener - Funkcja obsługująca zdarzenie DOMContentLoaded.
 * @returns {void}
 */


document.addEventListener('DOMContentLoaded', function() {
  /**
 * Element z klasą "animacja".
 * @constant {HTMLElement} animacja
 */
        const animacja = document.querySelector('.animacja');
        /**
 * Obsługuje kliknięcie na element z klasą "animacja", przełączając na nim klasę 'active'.
 * @function
 * @param {animacjaClickCallback} listener - Funkcja obsługująca zdarzenie kliknięcia.
 * @returns {void}
 */
        
        animacja.addEventListener('click', function() {
          this.classList.toggle('active');
        });
      });
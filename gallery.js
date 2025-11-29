/**
 * Klasa obsługująca galerię.
 * @class
 */


class GalleryHandler 
{
   /**
     * Otwiera popup z opisem obrazu po kliknięciu na element galerii.
     * @param {HTMLElement} element - Element galerii.
     * @returns {void}
     */
  openPopup(element) 
  {
    var description = element.querySelector('img').getAttribute('data-description');
    document.getElementById("popup-description").innerText = description;
    document.getElementById("popup").style.display = "block";
    
  }
  /**
     * Zamyka popup.
     * @returns {void}
     */
  closePopup() 
  {
    document.getElementById("popup").style.display = "none";
    
  }
  
}
/**
 * Instancja klasy obsługującej galerię.
 * @type {GalleryHandler}
 */
const galleryHandler = new GalleryHandler();
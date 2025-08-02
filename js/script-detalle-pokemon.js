// js/script-detalle-pokemon.js

document.addEventListener("DOMContentLoaded", function () {
    // --- 1. REFERENCIAS AL DOM ---
    const detailsContainer = document.getElementById("pokemon-details-container");

    // --- 2. FUNCIONES ---

    /**
     * Renderiza la ficha de coleccionista en el DOM.
     * @param {Object} pokemon - El objeto del Pokémon a mostrar.
     */
    function renderCollectorCard(pokemon) {
        // Obtenemos los datos de forma segura, con valores por defecto
        const name = pokemon.name || 'Desconocido';
        const image = pokemon.images?.large || 'path/to/default-image.png';
        const hp = pokemon.hp ?? 'N/A';
        const type = pokemon.types?.[0] ?? 'N/A';
        const weakness = pokemon.weaknesses?.[0]?.type ?? 'N/A';
        const description = pokemon.flavorText ?? 'Esta carta rara no tiene descripción, ¡lo que la hace aún más misteriosa!';
        const price = pokemon.cardmarket?.prices?.averageSellPrice ?? 5.00;

        // Limpia el mensaje de "Cargando..."
        detailsContainer.innerHTML = '';
        
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'pokemon-card-detail';
        cardWrapper.innerHTML = `
            <div class="detail-image-wrapper">
                <img src="${image}" alt="Carta de ${name}" class="detail-image">
            </div>
            <div class="detail-info-wrapper">
                <h2>${name}</h2>
                <div class="stats-grid">
                    <div class="stat-item"><strong>HP</strong><span>${hp}</span></div>
                    <div class="stat-item"><strong>Tipo</strong><span>${type}</span></div>
                    <div class="stat-item"><strong>Debilidad</strong><span>${weakness}</span></div>
                </div>
                <p class="description">${description}</p>
                <div class="purchase-section">
                    <div class="price-display">
                        <strong>Precio:</strong>
                        <span id="card-price" data-base-price="${price}">${price.toFixed(2)} €</span>
                    </div>
                    <div class="quantity-control">
                        <label for="quantity">Cantidad:</label>
                        <input type="number" id="quantity" value="1" min="1" max="10" aria-label="Cantidad">
                    </div>
                    <button class="buy-button" type="button">Añadir al Carrito</button>
                </div>
            </div>
        `;

        detailsContainer.appendChild(cardWrapper);
    }
    
    /**
     * Actualiza el precio total mostrado basado en la cantidad.
     */
    function updateTotalPrice() {
        const priceElement = document.getElementById('card-price');
        const quantityInput = document.getElementById('quantity');
        
        const basePrice = parseFloat(priceElement.dataset.basePrice);
        const quantity = parseInt(quantityInput.value, 10);
        
        if (isNaN(basePrice) || isNaN(quantity)) return;

        const totalPrice = (basePrice * quantity).toFixed(2);
        priceElement.textContent = `${totalPrice} €`;
    }

    /**
     * Maneja la lógica de "compra".
     */
    function handlePurchase(event) {
        if (event.target.classList.contains('buy-button')) {
            const quantity = document.getElementById('quantity').value;
            alert(`¡Has añadido ${quantity} carta(s) a tu carrito!`);
            event.target.textContent = '¡Añadido!';
            event.target.disabled = true;
        }
    }
    
    /**
     * Maneja el cambio de cantidad.
     */
    function handleQuantityChange(event) {
        if (event.target.id === 'quantity') {
            updateTotalPrice();
        }
    }

    /**
     * Muestra un mensaje de error en la página.
     * @param {string} message - El mensaje a mostrar.
     */
    function displayErrorMessage(message) {
        detailsContainer.innerHTML = `<p class="error-message">${message}</p>`;
    }

    /**
     * Punto de entrada principal de la página de detalles.
     */
    function init() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const pokemonId = urlParams.get("id");
            
            // Valida que el ID existe y es un número
            if (pokemonId === null || isNaN(parseInt(pokemonId, 10))) {
                throw new Error("ID de Pokémon no válido o no proporcionado.");
            }

            const allPokemonData = JSON.parse(localStorage.getItem("pokemonData"));

            if (!allPokemonData?.data) {
                throw new Error("No se encontraron datos de Pokémon. Por favor, vuelve al catálogo principal.");
            }
            
            const selectedPokemon = allPokemonData.data[pokemonId];
            if (!selectedPokemon) {
                throw new Error(`El Pokémon con ID "${pokemonId}" no fue encontrado.`);
            }

            renderCollectorCard(selectedPokemon);

            // Añadimos los event listeners usando delegación de eventos
            detailsContainer.addEventListener('click', handlePurchase);
            detailsContainer.addEventListener('input', handleQuantityChange);

        } catch (error) {
            console.error(error);
            displayErrorMessage(error.message);
        }
    }

    // --- 3. INICIALIZACIÓN ---
    init();
});
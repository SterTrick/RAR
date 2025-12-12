// Catalogo.js
document.addEventListener('DOMContentLoaded', function() {
    const equipmentTypeSelect = document.getElementById('equipment-type');
    
    if (equipmentTypeSelect) {
        equipmentTypeSelect.addEventListener('change', filterProducts);
        // Filtrar al cargar la página
        filterProducts();
    }

    function filterProducts() {
        const selectedCategory = equipmentTypeSelect.value;
        const allCards = document.querySelectorAll('.rental-card');
        
        console.log('Categoría seleccionada:', selectedCategory); // Para debug
        
        allCards.forEach(card => {
            if (selectedCategory === 'All') {
                card.style.display = 'block';
            } else {
                const cardCategory = card.getAttribute('category');
                if (cardCategory === selectedCategory) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }
});
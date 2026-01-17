document.addEventListener('DOMContentLoaded', () => {
    
    // --- Логика для секция: (Интерактив) ---
    

    const stepButtons = document.querySelectorAll('.step-btn');
    

    const stepContents = document.querySelectorAll('.step-content');

    // Перебираем кнопки и вешаем событие "клик"
    stepButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Убрать класс 'active' у всех кнопок
            stepButtons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Добавить класс 'active' нажатой кнопке
            button.classList.add('active');

            // 3. id целевого контента из атрибута data-target
            const targetId = button.getAttribute('data-target');

            // 4. Скрыть все блоки контента
            stepContents.forEach(content => {
                content.classList.remove('active');
            });

            // 5. Показать нужный блок
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    console.log('RusParking Scripts Loaded');
});

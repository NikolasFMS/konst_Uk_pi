/**
 * Вычисляет aHash (Average Hash) для изображения с канваса.
 * @param {HTMLCanvasElement} canvas - Канвас с изображением.
 * @param {number} size - Размер для уменьшения изображения (например, 8 для 64-битного хэша).
 * @returns {string} - 64-битный хэш в виде строки.
 */
function getAverageHash(canvas, size = 8) {
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = size;
    tempCanvas.height = size;

    // 1. Уменьшить изображение до size x size
    tempCtx.drawImage(canvas, 0, 0, size, size);

    // 2. Преобразовать в градации серого
    const imageData = tempCtx.getImageData(0, 0, size, size);
    const grayscale = [];
    for (let i = 0; i < imageData.data.length; i += 4) {
        const r = imageData.data[i];
        const g = imageData.data[i + 1];
        const b = imageData.data[i + 2];
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        grayscale.push(gray);
    }

    // 3. Вычислить среднее значение цвета
    const average = grayscale.reduce((sum, val) => sum + val, 0) / grayscale.length;

    // 4. Сформировать битовую строку: 1 если цвет больше среднего, 0 - если меньше
    const hash = grayscale.map(val => (val >= average ? '1' : '0')).join('');

    return hash;
}

/**
 * Вычисляет расстояние Хэмминга между двумя хэшами.
 * @param {string} hash1 - Первый хэш.
 * @param {string} hash2 - Второй хэш.
 * @returns {number} - Расстояние Хэмминга.
 */
function hammingDistance(hash1, hash2) {
    if (hash1.length !== hash2.length) {
        throw new Error("Хэши должны иметь одинаковую длину");
    }

    let distance = 0;
    for (let i = 0; i < hash1.length; i++) {
        if (hash1[i] !== hash2[i]) {
            distance++;
        }
    }
    return distance;
}
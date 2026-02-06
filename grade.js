(function() {
    const form = document.querySelector('#product_form');
    const selectOriginal = document.querySelector('#product_form > div.js-product-variants.form-row.mb-2');    
    const selectReal = selectOriginal ? selectOriginal.querySelector('select') : null;

    if (!selectReal) return;

    selectOriginal.style.display = 'none';

    let gradeDiv = document.createElement('div');
    gradeDiv.className = 'grade_class';
    gradeDiv.innerHTML = `
        <label for="grade_id">Selecione a variação:</label>
        <select id="grade_id" name="grade_id">
            <option value="var1">Variação 1</option>
            <option value="var2">Variação 2</option>
            <option value="var3">Variação 3</option>
        </select>
    `;

    // 5. Inserir na página antes do original
    selectOriginal.parentNode.insertBefore(gradeDiv, selectOriginal);
})();
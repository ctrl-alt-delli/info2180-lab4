console.log("test");
document.addEventListener('DOMContentLoaded', () => {

    const resultDiv = document.getElementById('result');
    const search = document.getElementById('search');
    const searchInput = document.getElementById('search-input');

    search.addEventListener('click', () => {

        const query = searchInput.value.trim();
    
        fetch(`superheroes.php?query=${encodeURIComponent(query)}`)
            .then(response => response.text())
            .then(data => {
                resultDiv.innerHTML = data;
            })
            .catch(error => {
                console.error("Error: ", error);
                resultDiv.innerHTML = "Error loading data";
            });
    });
});
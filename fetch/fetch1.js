let tbody = document.querySelector('tbody');

function lodu() {
    fetch(`https://api.github.com/users`)
        .then(response => response.json())
        .then(data => {
            data.forEach(object => {
                tbody.innerHTML += `
                <tr>
                    <td>${object.id}</td>
                    <td>${object.login}</td>
                    <td><img height="100" width="100" src="${object.avatar_url}" /></td>
                </tr>
                `;
            });
        });
}

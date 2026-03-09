//
const personalInfo = {
id: "0",
        firstname: "Jean May",
        lastname: "Cuezon",
        username: "ming-0906",
        email: "jeanmay.cuezon@nmsc.edu.ph",
        zipcode: "7032",
        address: "Mahayag, Dimataling, Zamboanga del Sur",
        latitude: "7.5523",
        longitude: "123.3256"
};

//
const personalRow = document.createElement("tr");
for (const key in personalInfo) {
const cell = document.createElement("td");
cell.textContent = personalInfo[key];
personalRow.appendChild(cell);
}
document.getElementById("users-table").appendChild(personalRow);
//
fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(data => {
    data.forEach(user => {
        const row = document.createElement("tr");
        const id = document.createElement("td");
        id.textContent = user.id;
        row.appendChild(id);

        const name = document.createElement("td");
        name.textContent = user.name.split(" ")[0];
        row.appendChild(name);

        const lastName = document.createElement("td");
        lastName.textContent = user.name.split(" ")[1];
        row.appendChild(lastName);

        const username = document.createElement("td");
        username.textContent = user.username;
        row.appendChild(username);

        const email = document.createElement("td");
        email.textContent = user.email;
        row.appendChild(email);

        const address = document.createElement("td");
        address.textContent = user.address.zipcode;
        row.appendChild(address);

        const addressDetail = document.createElement("td");
        addressDetail.textContent = user.address.street + ", " + user.address.suite + ", " + user.address.city + ", " + user.address.zipcode;
        row.appendChild(addressDetail);

        const latitude = document.createElement("td");
        latitude.textContent = user.address.geo.lat;
        row.appendChild(latitude);

        const longitude = document.createElement("td");
        longitude.textContent = user.address.geo.lng;
        row.appendChild(longitude);

        document.getElementById("users-table").appendChild(row);
    });
})
.catch(error => console.error('Error:', error));
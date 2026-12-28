const tbody = document.getElementById("tbody")
const getData = JSON.parse(window.localStorage.getItem("users")) || []
console.log(getData)
getData.forEach(element => {
    const tr = document.createElement("tr")
    const name = document.createElement("td")
    name.textContent = element.name

    const age = document.createElement("td")
    age.textContent = element.age

    const jk = document.createElement("td")
    jk.textContent = element.jenis_kelamin

    const rokok = document.createElement("td")
    rokok.textContent = element.rokok

    const namaRokok = document.createElement("td")
    namaRokok.textContent = element.perokok

    tr.append(name, age, jk, rokok, namaRokok)
    tbody.append(tr)
});
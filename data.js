const tbody = $("tbody")
const getData = JSON.parse(window.localStorage.getItem("users")) || []
console.log(getData)
getData.forEach(element => {
    const tr = $("<tr>")
    const name = $("<td>")
    name.text(element.name)

    const age = $("<td>")
    age.text(element.age)

    const jk = $("<td>")
    jk.text(element.jenis_kelamin)

    const rokok = $("<td>")
    rokok.text(element.rokok)

    const namaRokok = $("<td>")
    namaRokok.text(element.perokok)

    tr.append(name, age, jk, rokok, namaRokok)
    tbody.append(tr)

});

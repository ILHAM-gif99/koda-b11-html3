const user = JSON.parse(window.localStorage.getItem("users")) || []
const form = document.getElementById("form")
form.addEventListener("submit", (event) => {
    event.preventDefault()
    const form = new FormData(event.target)
    const data = Object.fromEntries(form.entries())
    data.perokok = form.getAll("perokok")
    user.push(data)
    window.localStorage.setItem("users", JSON.stringify(user))
    window.location.href = "data.html"
    event.target.reset()
})

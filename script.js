const user = JSON.parse(localStorage.getItem("users")) || []
$("form").on("submit", (event) => {
    event.preventDefault()
    const form = new FormData(event.target)
    const data = Object.fromEntries(form.entries())
    data.perokok = form.getAll("perokok")
    user.push(data)
    localStorage.setItem("users", JSON.stringify(user))
    location.href = "data.html"
    event.target.reset()
})

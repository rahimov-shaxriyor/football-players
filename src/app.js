import data from "./data.js"

const btnWrapper = document.querySelector('#btns-wrapper')
const playersList = document.querySelector('#players-list')
const input = document.querySelector('#input')

const positions = ["All", ...new Set(data.map(player => player.position))]

const updateUI = (filteredData) => {
    playersList.innerHTML = ""
    filteredData.forEach(p => {
        const li = document.createElement('li')
        const nameP = document.createElement('p')
        const ageP = document.createElement('p')
        const positionP = document.createElement('p')
        nameP.textContent = p.name
        ageP.textContent = "Age: " + p.age
        positionP.textContent = "Position: " + p.position
        li.classList.add("bg-white", "px-[10px]", "py-[5px]", "rounded-[10px]", "shadow",  "shadow-gray-400")
        li.append(nameP, ageP, positionP)
        playersList.append(li)
    })
}

updateUI(data)

input.addEventListener('input', () => {
    const searchedData = data.filter(p => {
        return p.name.toLowerCase().includes(input.value.toLowerCase())
    })
    updateUI(searchedData)
})

positions.forEach(el => {
    const btn = document.createElement('button')
    btn.textContent = el
    btn.classList.add("btn", "btn-outline", "btn-primary")
    btnWrapper.append(btn)

    btn.addEventListener('click', (e) => {
        const newData = data.filter(p => {
            return el == "All" ? data : p.position == el
        })
        updateUI(newData)
        input.value = ''

        for (let b of btnWrapper.children) {
            b.classList.remove("btn-active")
        }
        e.target.classList.add("btn-active")
    })
})

input.addEventListener('click', () => {
    for (let b of btnWrapper.children) {
        b.classList.remove("btn-active")
    }
    updateUI(data)
})



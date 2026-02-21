
// Методы запросов GET, POST, PUT, PATCH, DELETE

// GET - запрос на получения данных
// POST - запрос который отправляет данные
// PUT  - Запрос на изменения всех данных
// PATCH - запрос на изменение определенных данных
// DELETe - запрос на удаления данных

// function getUsers() {
//     fetch('https://jsonplaceholder.typicode.com/users')
//     .then((data) => data.json())
//     .then((res) => console.log(res))
//     .catch((err) => console.error(err))
// }
// getUsers()

async function getUsers2() {
    let list  = document.createElement('div')
    list.classList.add('list')
    try {
        let data = await fetch('https://jsonplaceholder.typicode.com/comments')
        let res = await data.json()
        res.forEach((item) => {
            let { name, email, body} = item
            let h2 = document.createElement('h2')
            let p  = document.createElement('p')
            let a  = document.createElement('a')
            let box = document.createElement('div')
            
            box.classList.add('box')
            
            h2.textContent = `Имя: ${name}`
            a.textContent = email
            a.href = '#'
            p.textContent  = `Comment: ${body}`
            
            box.append(h2,a,p)
            list.append(box)
        })
        document.body.append(list)
    } catch (error) {
        console.log(error);
    }
}
getUsers2()
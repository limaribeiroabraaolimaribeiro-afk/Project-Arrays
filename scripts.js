const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const buttonReduceAll = document.querySelector('.reduce-all')
const buttonFilterAll = document.querySelector('.filter-all')

function formatCurrency(value){
    const newValue = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value)
    return newValue
}

function showAll(arrayProducts) {
    let myLi = ''

    arrayProducts.forEach((product) => {
        myLi += `
            <li>
                <img src="${product.src}">
                <p>${product.name}</p>
                <p class="item-price">${formatCurrency(product.price)}</p>
            </li>
        `
    })

    list.innerHTML = myLi
}
function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))

    showAll(newPrices)
}

function reduceAllItems() {
    const totalPrice = menuOptions.reduce((acc, product) => acc + product.price, 0)

    list.innerHTML = `
    <li>
       <p>O valor dos itens é: R$ ${formatCurrency(totalPrice)}</p>
    </li>
    `
}

function filterAllItems() {
    const FilteredItems = menuOptions.filter((product) => product.vegan)

     showAll(FilteredItems)

}

buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAllItems)
buttonReduceAll.addEventListener('click', reduceAllItems)
buttonFilterAll.addEventListener('click', filterAllItems)


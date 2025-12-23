document.querySelector('.create').onclick = () => {
    document.querySelector('.createOverlay').classList.add('active');
    document.querySelector('.createScreen').classList.add('active');
}
document.querySelector('.cancel').onclick = () => {
    document.querySelector('.createOverlay').classList.remove('active');
    document.querySelector('.createScreen').classList.remove('active');
    clearData()
    count.disabled = false;
    create.textContent = 'Create'
}


document.querySelector('.filterIcon').onclick = () => {
    document.querySelector('.searchBy').classList.toggle('active')
}

let title = document.getElementById('title');
let category = document.getElementById('category');
let count = document.getElementById('count');
let quantity = document.getElementById('quantity');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let bonus = document.getElementById('bonus');
let cost = document.getElementById('cost');
let profit = document.getElementById('profit');
let revenue = document.getElementById('revenue');
let create = document.getElementById('create');
let cancel = document.getElementById('cancel');
let search = document.getElementById('search');

let mode = 'create'
let tmp;

// console.log(title,category,count,quantity,price,texas,ads,discount,Bonus,cost,profit,revenue)

function getTotal() {
    if(price.value || taxes.value || ads.value || bonus.value) {
        let costRes = (+price.value || 0) 
                    + (+taxes.value || 0) 
                    + (+ads.value || 0)
                    - (+discount.value || 0);
        
        cost.textContent = `Cost: ${costRes.toFixed(2)}`;
        
        cost.classList.add('active')
        if(bonus.value){
            let bonusResult = costRes * (1 + +bonus.value/100)
            revenue.textContent = `Revenue: ${bonusResult.toFixed(2)}`
            profit.textContent = `Profit: ${(bonusResult-costRes).toFixed(2)}`

            profit.classList.add('active')
            revenue.classList.add('active')
        }else{
            revenue.textContent = `Revenue: 0`
            profit.textContent = `Profit: 0`

            profit.classList.remove('active')
            revenue.classList.remove('active')
        }

    } else {
        cost.textContent = 'Cost: 0';
        cost.classList.remove('active')
    }
}


let dataPro
if(localStorage.product) {
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro = [];
}

function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    quantity.value = '';
    cost.value = '';
    profit.value = '';
    cost.textContent = 'Cost: 0';
    profit.textContent = 'Profit: 0';
    revenue.textContent = 'Revenue: 0';
    count.value = '';
    category.value = '';
    bonus.value = '';

    cost.classList.remove('active');
    profit.classList.remove('active');
    revenue.classList.remove('active');
}


create.onclick = () => {
    if(title.value && price.value && taxes.value && count.value && category.value && ads.value && bonus.value){
        
        let newPro = {
            title: title.value.charAt(0).toUpperCase() + title.value.slice(1).toLowerCase(),
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            quantity: quantity.value,
            cost: parseFloat(cost.textContent.match(/[\d.]+/)),
            profit: parseFloat(profit.textContent.match(/[\d.]+/)),
            revenue: parseFloat(revenue.textContent.match(/[\d.]+/)),
            count: count.value,
            category: category.value.charAt(0).toUpperCase() + category.value.slice(1).toLowerCase(),
            bonus: bonus.value,
        }
        
        if(mode === 'create') {
            if(newPro.count > 1) {
                for(let i = 0; i < newPro.count; i++) {
                    dataPro.push(newPro)
                }
            }else{
                dataPro.push(newPro)
            }
        }else if(mode === 'update') {
            dataPro[ tmp ] = newPro
            create.textContent = 'Create'
            mode = 'create'
        }

        localStorage.setItem('product', JSON.stringify(dataPro) )

        document.querySelector('.createOverlay').classList.remove('active');
        document.querySelector('.createScreen').classList.remove('active');
        
        showData()
        clearData()
    }
}



function showData() {
    let table = ''
    for(let i = 0; i < dataPro.length; i++){
        table += 
        `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].category}</td>
                <td>${dataPro[i].quantity}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].cost}</td>
                <td>${dataPro[i].profit}</td>
                <td>${dataPro[i].revenue}</td>
                <td>${dataPro[i].bonus}%</td>
                <td><button onclick="updateData( ${i} )" id="update">Update</button></td>
                <td><button onclick="deleteData( ${i} )" id="delete">Delete</button></td>
            </tr>
        `
    }
    document.getElementById('tbody').innerHTML = table
}

showData()




function deleteData(i){
    dataPro.splice(i, 1)

    localStorage.product = JSON.stringify(dataPro)
    showData()
    console.log(dataPro)
}


function updateData(i) {
    console.log(i)

    title.value = dataPro[i].title
    category.value = dataPro[i].category
    quantity.value = dataPro[i].quantity
    price.value = dataPro[i].price
    taxes.value = dataPro[i].taxes
    ads.value = dataPro[i].ads
    count.value = dataPro[i].count
    discount.value = dataPro[i].discount
    bonus.value = dataPro[i].bonus
    count.disabled = true
    document.querySelector('.createOverlay').classList.add('active');
    document.querySelector('.createScreen').classList.add('active');
    
    getTotal()
    create.textContent = 'Update'
    mode = 'update'
    tmp = i;
}










let searchMode = 'title'

// Search

function getSearchMode(id) {
    if(id === 'searchByTitle') {
        searchMode = 'title'
        search.placeholder = 'Search By Title'
    }else{
        searchMode = 'category'
        search.placeholder = 'Search By Category'
    }

    search.focus()
    search.value = ''
    showData()
}



function searchData(value) {

    let table = ''

    for(let i = 0; i < dataPro.length; i++) {
        if(searchMode === 'title') {
            if(dataPro[i].title.includes(value.charAt(0).toUpperCase() + value.slice(1).toLowerCase())) {
                table += 
                `
                <tr>
                    <td>${i + 1}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].category}</td>
                    <td>${dataPro[i].quantity}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].cost}</td>
                    <td>${dataPro[i].profit}</td>
                    <td>${dataPro[i].revenue}</td>
                    <td>${dataPro[i].bonus}%</td>
                    <td><button onclick="updateData( ${i} )" id="update">Update</button></td>
                    <td><button onclick="deleteData( ${i} )" id="delete">Delete</button></td>
                </tr>
                `
            }
        }else{
            if(dataPro[i].category.includes(value.charAt(0).toUpperCase() + value.slice(1).toLowerCase())) {
                table += 
                `
                <tr>
                    <td>${i + 1}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].category}</td>
                    <td>${dataPro[i].quantity}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].cost}</td>
                    <td>${dataPro[i].profit}</td>
                    <td>${dataPro[i].revenue}</td>
                    <td>${dataPro[i].bonus}%</td>
                    <td><button onclick="updateData( ${i} )" id="update">Update</button></td>
                    <td><button onclick="deleteData( ${i} )" id="delete">Delete</button></td>
                </tr>
                `
            }
        }
    }





    document.getElementById('tbody').innerHTML = table
}
BASE_URL="http://localhost:3001/"

function getProducts(){
    return fetch(BASE_URL + '/products')
}

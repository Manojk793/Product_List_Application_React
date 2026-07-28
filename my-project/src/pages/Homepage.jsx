import { useEffect } from "react";

export const HomePage=()=>{
    function fetchProducts(){
        return fetch("http://localhost:3001/products")
    }

    useEffect(()=>{
        fetchProducts().then((response)=>{
            console.log(response)
        })
    }, [])

    return ( 
        <div>

            <h1>Home Page</h1>
            <h2>Products List</h2>
        </div>

        
    )
}
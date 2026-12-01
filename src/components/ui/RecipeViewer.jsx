import { useState, useEffect } from "react"

export default function RecipeViewer() {

    const [product, setProduct] = useState([])

    useEffect(() => {
        async function fetchTodos() {
            const response = await fetch('https://dummyjson.com/recipes')
            const data = await response.json()
            setProduct(data.recipes)
        }
        fetchTodos()
    }, [])

    return (
        <section>
            {
                product.map((item) => {
                    console.log(item)
                    return (
                        <div key={item.id}>
                            <h1>
                                {item.name}
                            </h1>
                        </div>
                    )
                })
            }
        </section>
    )
}
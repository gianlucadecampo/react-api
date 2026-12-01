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
        <section className="grid grid-cols-3 gap-5">
            {
                product.map((item) => {
                    console.log(item)
                    return (
                        <div key={item.id}>
                            <h1 className="text-center font-bold p-1">
                                {item.name}
                            </h1>
                            <span><img src={item.image} alt={`img.${item.id}`} /></span>
                        </div>
                    )
                })
            }
        </section>
    )
}
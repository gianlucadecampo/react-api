import { useState, useEffect } from "react"
import loading from '../../assets/loading.gif'

export default function RecipeViewer() {

    const [product, setProduct] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchTodos() {
            setIsLoading(true)
            await new Promise((resolve) => {    //virtual delay from fetching
                setTimeout(resolve, 2000)
            })
            try {
                const response = await fetch('https://dummyjson.com/recipes')
                //error searching
                if (!response.ok) {
                    throw new Error('Error fetching data (wrong http call)')
                }
                const data = await response.json()
                setProduct(data.recipes)
            }
            catch (e) {
                setError(e.message)
            }
            finally {
                setIsLoading(false)
            }
        }
        fetchTodos()
    }, [])

    return (
        //error message on wrong http call
        //loader on delay and mapping recipe items
        <div>
            {error && <p className="text-center text-xl font-semibold text-red-600">{error}</p>}
            {isLoading && <img src={loading} alt="..." className="block mx-auto mt-3" />}
            <section className="grid grid-cols-3 gap-5">
                {
                    product.map((item) => {
                        //console.log(item)
                        return (
                            <div key={item.id}>
                                {/*item.id%2==0 for alternate in order underline colors*/}
                                <h1 className={`text-center font-bold p-1 font-mono underline tracking-tighter text-nowrap 
                                ${(item.id % 2 == 0) ? 'decoration-pink-400' : 'decoration-sky-400'}`}>
                                    {item.name}
                                </h1>
                                <span><img src={item.image} alt={`img.${item.id}`} /></span>
                            </div>
                        )
                    })
                }
            </section>
        </div>
    )
}
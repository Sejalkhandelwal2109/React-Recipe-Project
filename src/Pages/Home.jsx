import axios from 'axios';
import React, { useEffect, useState } from 'react'
import RecipeCard from '../Components/RecipeCards';
import useLoading from '../Hooks/useLoading';

function Home() {

  const [recipes, setRecipes] = useState([])
  // const [loader, setLoader] = useState(true)
  const [total, setTotal] = useState(0)
  const [errorMsg, setErrorMsg] = useState("")
  const [searchquery, setSearchQuery] = useState("")
  const {loading , startLoading , stopLoading} = useLoading()

  async function fetchrecipes(skipCount, query) {
    startLoading()
    let url = `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`
    if (query) {
      url = `https://dummyjson.com/recipes/search?limit=6&skip=${skipCount}&q=${query}`
    }
    // setSearchLoader(false)
    try {
      const { data } = await axios.get(url)
      setRecipes((prev) => skipCount === 0 ? data.recipes : [...prev, ...data.recipes])
      // console.log(recipes);
      setTotal(data.total)
      // console.log(data);

    } catch (error) {
      setErrorMsg("Please try again later...")
    }
    stopLoading()


  }
  useEffect(() => {
    fetchrecipes(0)
  }, [])

  function handleInput(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    let query = form.get("query").trim()

    // if (!query) {
    //   return
    // }
    // console.log(query);
    fetchrecipes(0, query)
    setSearchQuery(query)
  }
  // if (loader) {
  //   return <p className='text-center py-6 text-muted'>Loading...</p>
  // }

  if (errorMsg) {
    return (
      <main className='max-w-6xl mx-auto px-4 py-4'>
        <p className='text-accent text-center text-3xl'>{errorMsg}</p>
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <form onSubmit={handleInput} className="flex gap-2 max-w-md mx-auto mb-8">
        <input
          type="text" name='query'
          placeholder="Search recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button type="submit" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
          Search
        </button>
      </form>
      {
        loading && <p className='text-center py-6 text-muted'>Loading...</p>
      }
      {!loading && recipes.length === 0 && <p className='text-center py-6 text-muted'>{`No recipes found for ${searchquery}`}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))
        }
      </div>

      {recipes.length < total && <div className="text-center mt-8">
        <button
          type="button"
          onClick={() => fetchrecipes(recipes.length, searchquery)}
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
        >
          Load More
        </button>
      </div>
      }
      {/* {loader && <h1 className='font-bold text-5xl flex min-h-screen justify-center'>loading.....</h1>} */}
    </main>
  );

}

export default Home
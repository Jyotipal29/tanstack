import { createServerFn } from "@tanstack/react-start";
const POKI_URL = "https://pokeapi.co/api/v2/pokemon"

export const getPokemonFn = createServerFn({
    method:"GET"
}).handler(async ()=>{
     const response = await fetch(POKI_URL)
    const data = await response.json()
    console.log(data, "this is response")
    return data
})
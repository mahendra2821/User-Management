export default function SearchBar({
setSearch
}){

return(

<input

placeholder="Search..."

className="
border
p-3
w-full
mt-5
"

onChange={
e=>

setSearch(
e.target.value
)

}

/>

)

}
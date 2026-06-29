export default function UserTable({

users,
remove

}){

return(

<table
className="
w-full
mt-6
border
"
>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{

users.map(u=>(

<tr
key={u.id}
>

<td>{u.id}</td>

<td>{u.name}</td>

<td>{u.email}</td>

<td>

<button>

✏️

</button>

<button

onClick={
()=>
remove(
u.id
)
}

>

🗑️

</button>

</td>

</tr>

))

}

</tbody>

</table>

)

}
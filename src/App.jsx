import { useEffect, useState } from "react";
import UserModal from "./components/UserModal";

import {
FaTrash,
FaEdit,
FaPlus,
FaSearch
}
from "react-icons/fa";

import {
ToastContainer,
toast
}
from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

export default function App() {

const [users,setUsers]=useState([]);

const [search,setSearch]=useState("");

const [show,setShow]=useState(false);

const [editUser,setEditUser]=useState(null);

useEffect(()=>{

const stored=
localStorage.getItem(
"users"
);

if(stored){

setUsers(
JSON.parse(stored)
);

}

else{

fetch(
"https://jsonplaceholder.typicode.com/users"
)

.then((r)=>
r.json()
)

.then((data)=>{

setUsers(data);

localStorage.setItem(
"users",
JSON.stringify(data)
);

});

}

},[]);

useEffect(()=>{

localStorage.setItem(
"users",
JSON.stringify(users)
);

},[users]);

const saveUser=(data)=>{

if(editUser){

setUsers(

users.map((u)=>

u.id===editUser.id

?

{
...u,
...data
}

:

u

)

);

toast.success(
"User Updated"
);

}

else{

setUsers([

...users,

{
id:Date.now(),

...data
}

]);

toast.success(
"User Added"
);

}

setShow(false);

setEditUser(null);

};

const deleteUser=(id)=>{

setUsers(

users.filter(

(u)=>

u.id!==id

)

);

toast.error(
"User Deleted"
);

};

const filtered=

users.filter(

(u)=>

u.name

?.toLowerCase()

.includes(

search.toLowerCase()

)

);

return(

<div className="min-h-screen bg-slate-100 p-10">

{/* HEADER */}

<div
className="
flex
justify-between
items-center
"
>

<div>

<h1
className="
text-5xl
font-bold
text-slate-900
"
>

User Management

</h1>

<p
className="
text-gray-500
mt-2
"
>


</p>

</div>

<button

onClick={()=>{

setShow(true);

setEditUser(null);

}}

className="
bg-gradient-to-r
from-blue-900
to-indigo-800
text-white
px-6
py-3
rounded-2xl
shadow-lg
hover:scale-105
duration-300
"

>

<FaPlus className="inline mr-2"/>

Add User

</button>

</div>

{/* SEARCH */}

<div
className="
relative
mt-8
"
>

<FaSearch
className="
absolute
top-5
left-5
text-gray-400
"
/>

<input

placeholder="Search users..."

className="
w-full
pl-14
p-4
rounded-2xl
bg-white
shadow
outline-none
"

onChange={(e)=>

setSearch(
e.target.value
)

}

/>

</div>

{/* TABLE */}

<div
className="
bg-white
rounded-3xl
mt-8
shadow-xl
overflow-hidden
"
>

<table className="w-full">

<thead>

<tr
className="
bg-slate-50
text-left
"
>

<th className="p-5">
ID
</th>

<th>
Name
</th>

<th>
Email
</th>

<th>
Department
</th>

<th>
Actions
</th>

</tr>

</thead>

<tbody>

{

filtered.map((u)=>(

<tr

key={u.id}

className="
border-b
hover:bg-slate-50
duration-300
"

>

<td className="p-5">

{u.id}

</td>

<td>

{u.name}

</td>

<td>

{u.email}

</td>

<td>

<span
className="
bg-blue-100
text-blue-700
px-4
py-2
rounded-full
text-sm
"
>

{

u.company?.name

||

u.department

||

"General"

}

</span>

</td>

<td>

<div
className="
flex
gap-5
"
>

<button

onClick={()=>{

setEditUser(u);

setShow(true);

}}

className="
text-blue-700
hover:scale-125
duration-300
"

>

<FaEdit/>

</button>

<button

onClick={()=>

deleteUser(
u.id
)

}

className="
text-red-500
hover:scale-125
duration-300
"

>

<FaTrash/>

</button>

</div>

</td>

</tr>

))

}

</tbody>

</table>

</div>

{/* MODAL */}

{

show &&

<UserModal

save={saveUser}

editUser={editUser}

close={()=>

setShow(false)

}

/>

}

<ToastContainer/>

</div>

);

}
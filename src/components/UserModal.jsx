import { useState } from "react";
import { FaUser, FaEnvelope, FaBuilding } from "react-icons/fa";

export default function UserModal({
  save,
  close,
  editUser,
}) {

const [form,setForm]=useState({

name:
editUser?.name || "",

email:
editUser?.email || "",

department:
editUser?.company?.name ||
editUser?.department ||
""

})

const submit=()=>{

save({

...form,

company:{
name:form.department
}

})

}

return (

<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">

<div
className="w-[520px]
bg-white
rounded-3xl
shadow-2xl
p-8
animate-fade"
>

<div className="mb-8">

<h2 className="text-3xl font-bold">

{
editUser
?
"Edit User"
:
"Add User"
}

</h2>

<p className="text-gray-500">

Create and manage users

</p>

</div>

{/* Name */}

<div className="mb-5">

<label className="font-medium">

Full Name

</label>

<div className="relative mt-2">

<FaUser
className="
absolute
left-4
top-4
text-gray-400
"
/>

<input

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

placeholder="Enter name"

className="
w-full
pl-12
p-4
rounded-xl
border
focus:ring-2
focus:ring-blue-500
outline-none
"
/>

</div>

</div>

{/* Email */}

<div className="mb-5">

<label>

Email

</label>

<div className="relative mt-2">

<FaEnvelope
className="
absolute
left-4
top-4
text-gray-400
"
/>

<input

value={form.email}

onChange={(e)=>

setForm({

...form,

email:e.target.value

})

}

placeholder="Email"

className="
w-full
pl-12
p-4
rounded-xl
border
focus:ring-2
focus:ring-blue-500
"
/>

</div>

</div>

{/* Department */}

<div className="mb-8">

<label>

Department

</label>

<div className="relative mt-2">

<FaBuilding
className="
absolute
left-4
top-4
text-gray-400
"
/>

<select

value={form.department}

onChange={(e)=>

setForm({

...form,

department:
e.target.value

})

}

className="
w-full
pl-12
p-4
rounded-xl
border
focus:ring-2
focus:ring-blue-500
"

>

<option>

Select Department

</option>

<option>

Frontend

</option>

<option>

Backend

</option>

<option>

AI Team

</option>

<option>

Marketing

</option>

<option>

HR

</option>

<option>

Design

</option>

</select>

</div>

</div>

<div className="flex justify-end gap-4">

<button

onClick={close}

className="
px-6
py-3
rounded-xl
bg-gray-100
hover:bg-gray-200
"

>

Cancel

</button>

<button

onClick={submit}

className="
px-6
py-3
rounded-xl
bg-gradient-to-r
from-blue-800
to-indigo-700
text-white
hover:scale-105
duration-300
"

>

{
editUser
?
"Update User"
:
"Create User"
}

</button>

</div>

</div>

</div>

)

}
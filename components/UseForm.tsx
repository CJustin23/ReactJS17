import React, { useState } from 'react'

export default function UserForm() {
      const [name, setName] = useState<string | null>("An");
  return (
    <div>
     <h5>Họ và tên {name}</h5> 
    </div>
  )
}
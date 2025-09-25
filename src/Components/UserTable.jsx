import React from 'react'

const UserTable = ({users}) => {
  return (
    <div className='bg-white shadow-md rounded-lg overflow-hidden w-full max-w-3xl'>
            <table className='table-auto w-full border-collapse'>
                <thead className='bg-blue-600 text-white'>
                    <tr>
                        <th className='px-4 py-2 text-center'>Name</th>
                        <th className='px-4 py-2 text-center'>Email</th>
                        <th className='px-4 py-2 text-center'>Username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {users.length>0?(users.map((user)=>(
                        <tr key={user.id}>
                             <td className='text-center py-2'>{user.name}</td>
                             <td className='text-center py-2'>{user.email}</td>
                             <td className='text-center py-2'>{user.username}</td>
                        </tr>
                    ))):(
                        <tr>
                            <td>No users found</td>
                        </tr>
                    )}
                </tbody>
            </table>
    </div>
  )
}

export default UserTable
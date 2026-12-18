import { useGetUserQuery, useGetUsersQuery } from "../api/usersApi"

const App = () => {
    useGetUsersQuery()
    useGetUserQuery()

    return (
        <p>App2</p>
    )
}

export default App

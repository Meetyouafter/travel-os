import { useGetUsersQuery } from "../api/usersApi"

const App = () => {
    useGetUsersQuery()

    return (
        <p>App2</p>
    )
}

export default App

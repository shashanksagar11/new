import { useState } from "react";

const GithubUser = () =>{
    const [user, setUser] = useState(null)
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('')

    const fetchUser = async() =>{
        if(!username.trim()) return;

        setLoading(true)
        setUser(null)
        setError('')

        try {
            const res = await fetch(`https://api.github.com/users/${username}`);
            if(res.status === 404){
                throw new Error('User not found')
            }
            if(!res.ok){
                throw new Error('Something went wrong')
            }
    
            const data = await res.json()
            console.log(data)
            setUser(data)
        } catch (error) {
            setError(error.message)
            setUser(null)
        }finally{
            setLoading(false)
        }

    }

return(
    <div>
        <h2>Github user name</h2>
        <div>
            <input
            type="text"
            value={username}
            placeholder="search something"
            onChange={(e) => setUsername(e.target.value)}
            />
            <button onClick={fetchUser}>Search</button>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p style={{color: 'red'}}>{error}</p>}

        {
            user && (
                <div>
                    <img src={user.avatar_url} alt='avatar' width='100'/>
                    <p>Name: {user.name || 'NA'}</p>
                    <p>Location: {user.location || 'NA'}</p>
                    <p>Followers: {user.followers || 'NA'}</p>
                </div>
            )
        }
    </div>
)
}
export default GithubUser;
function Login({ onBack }: { onBack: () => void }) {
    return (
        <div className="card">
            <button onClick={onBack} style={{ marginBottom: "1rem" }}>← Back</button>
            <h1>Login</h1>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input type="text" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <button onClick={() => alert("Logged in!")}>Login</button>
                <button onClick={() => alert("Register")}>Register</button>
            </div>
        </div>
    )
}

export default Login
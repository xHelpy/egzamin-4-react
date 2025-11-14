import logo from './logo.svg';
import './App.css';
import React, {useState} from "react";
import Main from "./Main";
function App() {
    const [user,setUser] = useState("default");
    const [password,setPassword] = useState();

    const [logged,setLogged] = useState(false);

    return (
        <div className="App">

            {!logged &&
            <div className="login-form">
                <h2 className="login-title">Zaloguj się: </h2>
                <input onChange={(e) => setUser(e.target.value)} className="login-input" type="text" placeholder="Wpisz Nazwe..."/>
                <br/>
                <input onChange={(e) => setPassword(e.target.value)} className="login-input" type="password" placeholder="Wpisz Hasło..."/>
                <br/>
                <button onClick={() => setLogged(true)} className="login-button">Zaloguj</button>
            </div>

            }
            {
                logged &&
                <div>

                <button onClick={() => setLogged(false)} className="main-button">Wyloguj</button>
                    <Main user={user}></Main>
                </div>

            }
        </div>
    );
}

export default App;

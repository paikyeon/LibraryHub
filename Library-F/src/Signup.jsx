import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const navigate = useNavigate();

    const signup = () => {

        fetch("http://localhost:8081/users/signup", {

            method: "POST",

            headers: {
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                username,
                password,
                name
            })

        })
        .then(res => {

            if(res.ok){

                alert("회원가입이 완료되었습니다.");

                navigate("/");

            }else{

                alert("회원가입 실패");

            }

        });

    };

    return (

        <div className="signup-container">

            <h1>회원가입</h1>

            <input
                type="text"
                placeholder="아이디"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <input
                type="text"
                placeholder="이름"
                value={name}
                onChange={(e)=>setName(e.target.value)}
            />

            <button onClick={signup}>
                회원가입
            </button>

        </div>

    );

}

export default Signup;
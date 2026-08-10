import { useState } from "react";
import { useNavigate } from "react-router-dom";



function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    fetch("http://localhost:8081/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    })
      .then((res) => {
    if (!res.ok) {
        throw new Error("로그인 요청 실패");
    }
    return res.json();
})
.then((data) => {
    if (data.success) {
localStorage.setItem("username", data.username);
localStorage.setItem("role", data.role);

setIsLoggedIn(true);

alert(`${data.username}님 환영합니다.`);
navigate("/library");
    } else {
        alert("아이디 또는 비밀번호가 틀렸습니다.");
    }
})
      .catch((err) => console.error(err));
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>📚 LibraryHub 로그인</h2>

        <input
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>로그인</button>
        <p>
    아직 회원이 아니신가요?
</p>

<button
    onClick={() => navigate("/signup")}
>
    회원가입
</button>
      </div>
    </div>
  );
}

export default Login;
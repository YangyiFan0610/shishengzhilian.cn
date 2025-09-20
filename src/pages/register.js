import { useState } from "react";

export default function Register() {
  const [method, setMethod] = useState("phone"); // "phone" or "email"
  const [account, setAccount] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSendCode = async () => {
    // 调用后端 API 发送验证码
    const res = await fetch("/api/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ method, account }),
    });
    const data = await res.json();
    setMessage(data.message);
  };

  const handleRegister = async () => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ method, account, code, password, username }),
    });
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>注册</h2>

      {/* 选择注册方式 */}
      <div>
        <button onClick={() => setMethod("phone")}>手机注册</button>
        <button onClick={() => setMethod("email")}>邮箱注册</button>
      </div>

      {/* 输入账号 */}
      <input
        type="text"
        placeholder={method === "phone" ? "手机号" : "邮箱"}
        value={account}
        onChange={(e) => setAccount(e.target.value)}
        style={{ margin: 10, padding: 5, width: "80%" }}
      />

      {/* 验证码 */}
      <div style={{ margin: 10 }}>
        <input
          type="text"
          placeholder="验证码"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ padding: 5, width: "50%" }}
        />
        <button onClick={handleSendCode} style={{ marginLeft: 10 }}>
          获取验证码
        </button>
      </div>

      {/* 用户名 */}
      <input
        type="text"
        placeholder="用户名"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ margin: 10, padding: 5, width: "80%" }}
      />

      {/* 密码 */}
      <div style={{ margin: 10 }}>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="密码（至少8位，含字母数字）"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 5, width: "70%" }}
        />
        <button onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "隐藏" : "显示"}
        </button>
      </div>

      {/* 注册按钮 */}
      <button
        style={{ padding: "10px 20px", marginTop: 20 }}
        onClick={handleRegister}
      >
        注册
      </button>

      {/* 提示信息 */}
      {message && <p style={{ color: "blue" }}>{message}</p>}
    </div>
  );
}

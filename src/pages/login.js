import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [identity, setIdentity] = useState(""); // 身份
  const [method, setMethod] = useState("phone"); // 登录方式
  const [account, setAccount] = useState(""); // 手机号/邮箱
  const [code, setCode] = useState(""); // 验证码
  const [isCodeSent, setIsCodeSent] = useState(false);

  const sendCode = () => {
    if (!account) {
      alert("请输入手机号或邮箱");
      return;
    }
    setIsCodeSent(true);
    alert(`验证码已发送至 ${account}`);
  };

  const handleLogin = () => {
    if (!identity) return alert("请选择身份");
    if (!account) return alert("请输入手机号或邮箱");
    if (!code) return alert("请输入验证码");
    alert("登录成功！");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center" }}>登录</h2>

      {/* 身份选择 */}
      <div>
        <label>选择身份：</label>
        <select value={identity} onChange={(e) => setIdentity(e.target.value)}>
          <option value="">请选择</option>
          <option value="student">学生</option>
          <option value="teacher">老师</option>
        </select>
      </div>

      {/* 登录方式选择 */}
      <div style={{ marginTop: "15px" }}>
        <label>登录方式：</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="phone">手机</option>
          <option value="email">邮箱</option>
        </select>
      </div>

      {/* 手机号/邮箱 */}
      <div style={{ marginTop: "15px" }}>
        <input
          type={method === "phone" ? "tel" : "email"}
          placeholder={method === "phone" ? "请输入手机号" : "请输入邮箱"}
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {/* 验证码 */}
      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="请输入验证码"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={sendCode} style={{ padding: "8px 12px" }}>
          {isCodeSent ? "重新发送" : "发送验证码"}
        </button>
      </div>

      {/* 登录按钮 */}
      <button onClick={handleLogin} style={{ marginTop: "20px", width: "100%", padding: "10px", background: "black", color: "white" }}>
        登录
      </button>

      {/* 跳转注册 */}
      <p style={{ textAlign: "right", marginTop: "15px" }}>
        没有账号？ <Link href="/register"><span style={{ color: "blue", cursor: "pointer" }}>点击注册</span></Link>
      </p>
    </div>
  );
}

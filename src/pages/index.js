import { useState } from "react";

export default function Home() {
  const [showModal, setShowModal] = useState(true); // 控制弹窗显示
  const [role, setRole] = useState(""); // 存储身份选择

  const handleRoleSelect = (selectedRole) => setRole(selectedRole);
  const handleClose = () => setShowModal(false);

  return (
    <div>
      {/* 顶部分类条 */}
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: "10px 0",
        position: "sticky",
        top: 0,
        zIndex: 10,
        borderBottom: "1px solid #ddd"
      }}>
        <span style={{ color: "#000", cursor: "pointer" }}>国内老师</span>
        <span style={{ color: "#000", cursor: "pointer" }}>外教</span>
        <span style={{ color: "#000", cursor: "pointer" }}>留学背景</span>
        <span style={{ color: "#000", cursor: "pointer" }}>书法</span>
        <span style={{ color: "#000", cursor: "pointer" }}>绘画</span>
        <span style={{ color: "#000", cursor: "pointer" }}>乐器</span>
        <span style={{ color: "#000", cursor: "pointer" }}>其他</span>
      </div>

      {/* 广告图 */}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <img
          src="/banner.jpg"
          alt="广告图"
          style={{ width: "100%", maxHeight: 400, objectFit: "cover" }}
        />
      </div>

      {/* 登录弹窗 */}
      {showModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: 30,
            borderRadius: 10,
            minWidth: 300,
            textAlign: "center"
          }}>
            {!role ? (
              <>
                <h2>请选择身份</h2>
                <button
                  onClick={() => handleRoleSelect("student")}
                  style={{ padding: "10px 20px", margin: 10 }}
                >
                  学生
                </button>
                <button
                  onClick={() => handleRoleSelect("teacher")}
                  style={{ padding: "10px 20px", margin: 10 }}
                >
                  老师
                </button>
              </>
            ) : (
              <>
                <h2>{role === "student" ? "学生登录" : "老师登录"}</h2>
                <input
                  type="text"
                  placeholder="账号"
                  style={{ margin: 10, padding: 5, width: "80%" }}
                />
                <input
                  type="password"
                  placeholder="密码"
                  style={{ margin: 10, padding: 5, width: "80%" }}
                />
                <div>
                  <button
                    style={{ padding: "10px 20px", margin: 10 }}
                    onClick={handleClose}
                  >
                    登录
                  </button>
                </div>
                <div style={{ marginTop: 10 }}>
                  <button
                    onClick={() => setRole("")}
                    style={{ fontSize: 12, color: "#555" }}
                  >
                    返回选择身份
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

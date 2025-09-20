export default function handler(req, res) {
  if (req.method === "POST") {
    const { account, code, password, username } = req.body;

    // 这里应该验证验证码是否正确
    if (!code || code.length !== 6) {
      return res.status(400).json({ message: "验证码错误" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "密码必须至少8位" });
    }

    res.status(200).json({ message: "注册成功！" });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}

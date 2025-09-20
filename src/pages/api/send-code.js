export default function handler(req, res) {
  if (req.method === "POST") {
    const { method, account } = req.body;

    // 生成验证码
    const code = Math.floor(100000 + Math.random() * 900000);

    // ⚠️ 这里简化处理：实际应存到数据库/缓存，并发送短信/邮件
    console.log(`向 ${method}: ${account} 发送验证码 ${code}`);

    res.status(200).json({ message: "验证码已发送（测试环境控制台查看）" });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}

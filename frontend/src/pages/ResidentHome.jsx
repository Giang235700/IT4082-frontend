import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import AvatarIcon from "../assets/images/avatar.png";
import HomeIcon from "../assets/images/home.png";
import ContractIcon from "../assets/images/contract.png";
import MoneyIcon from "../assets/images/money.png";
import NotificationIcon from "../assets/images/notification.png";

export default function ResidentHome() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [hoverLogin, setHoverLogin] = useState(false);
  const [hoverCard, setHoverCard] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const residentFunctions = [
    { name: "Hồ sơ", icon: AvatarIcon },
    { name: "Hộ khẩu", icon: HomeIcon },
    { name: "Đăng ký", icon: ContractIcon },
    { name: "Chi phí", icon: MoneyIcon },
    { name: "Thông báo", icon: NotificationIcon },
  ];

  const newsSlides = [
    {
      id: 1,
      image:
        "https://deltagroup.vn/wp-content/uploads/2019/04/phoi-canh-vincity-grand-park-quan-9.jpg",
      title: "Cập nhật dịch vụ đăng ký tạm trú/tạm vắng",
      date: "12/12/2025",
      content:
        "Hệ thống đăng ký tạm trú/tạm vắng được nâng cấp, cư dân có thể thực hiện hoàn toàn trực tuyến.",
    },
    {
      id: 2,
      image:
        "https://saigoncons.com.vn/wp-content/uploads/2020/07/trung-tam-thuong-mai-79b-ly-thuong-kiet-1350x876.jpg",
      title: "Hướng dẫn nộp phí cư dân tháng 12",
      date: "10/12/2025",
      content:
        "Cư dân kiểm tra và nộp phí điện nước trực tuyến ngay trên hệ thống.",
    },
    {
      id: 3,
      image: "https://pinoydeal.ph/oc-content/uploads/615/99378_original.jpg",
      title: "Hoạt động xây dựng Quỹ vì Người Nghèo",
      date: "05/12/2025",
      content:
        "Cư dân chung tay đóng góp nhằm hỗ trợ trẻ em vùng cao có hoàn cảnh khó khăn.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % newsSlides.length);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev === 0 ? newsSlides.length - 1 : prev - 1));

  const expenseData = [
    { month: "1", mandatory: 800000, donate: 150000 },
    { month: "2", mandatory: 820000, donate: 180000 },
    { month: "3", mandatory: 790000, donate: 140000 },
    { month: "4", mandatory: 850000, donate: 200000 },
    { month: "5", mandatory: 800000, donate: 180000 },
    { month: "6", mandatory: 900000, donate: 220000 },
    { month: "7", mandatory: 880000, donate: 190000 },
    { month: "8", mandatory: 920000, donate: 210000 },
    { month: "9", mandatory: 870000, donate: 170000 },
    { month: "10", mandatory: 950000, donate: 230000 },
    { month: "11", mandatory: 960000, donate: 250000 },
    { month: "12", mandatory: 980000, donate: 270000 },
  ];

  const styles = {
    header: {
      width: "100%",
      background: "#fff",
      padding: "12px 30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: "1px solid #ccc",
      fontFamily: "'Segoe UI', sans-serif",
      position: "sticky",
      top: 0,
      zIndex: 99,
    },
    logo: { fontWeight: 700, fontSize: "26px", color: "#0a3a8a" },
    btn: {
      padding: "8px 16px",
      borderRadius: "6px",
      border: "1px solid #0a3a8a",
      cursor: "pointer",
      fontWeight: 600,
      background: hoverLogin ? "#0a3a8a" : "white",
      color: hoverLogin ? "white" : "#0a3a8a",
      transition: "0.2s",
    },
    container: {
      display: "flex",
      background: "linear-gradient(135deg, #eef2f7, #f8f9fc)",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
    },
    sidebar: {
      width: "230px",
      background: "#fff",
      borderRight: "1px solid #e2e2e2",
      paddingTop: "30px",
      display: "flex",
      flexDirection: "column",
    },
    sidebarTitle: {
      padding: "0 20px",
      fontWeight: 700,
      fontSize: "18px",
      marginBottom: "10px",
      color: "#0a3a8a",
    },
    sidebarItem: {
      padding: "14px 20px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      borderRadius: "8px",
      transition: "0.25s",
      color: "#1a4fb8",
      fontWeight: 500,
    },
    icon: { width: "22px", height: "22px" },
    main: {
      flex: 1,
      padding: "30px 35px",
      display: "flex",
      gap: "30px",
    },
    leftCol: { flex: 2.5 },
    rightCol: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "25px",
    },
    card: {
      background: "#fff",
      padding: "22px",
      borderRadius: "15px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      transition: "0.25s",
    },
    cardHover: {
      transform: "translateY(-4px) scale(1.01)",
      boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
    },
    cardTitle: {
      fontSize: "20px",
      fontWeight: "700",
      marginBottom: "16px",
      color: "#0a3a8a",
    },
    slideBox: {
      width: "100%",
      height: "350px",
      borderRadius: "15px",
      overflow: "hidden",
      position: "relative",
      marginBottom: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    },
    slideImg: { width: "100%", height: "350px", objectFit: "cover" },
    slideCaption: {
      position: "absolute",
      bottom: 0,
      width: "100%",
      padding: "15px",
      background: "rgba(0,0,0,0.45)",
      color: "white",
    },
    navBtn: {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      padding: "10px",
      background: "rgba(0,0,0,0.4)",
      borderRadius: "50%",
      cursor: "pointer",
      color: "white",
      fontSize: "22px",
      userSelect: "none",
    },
    leftBtn: { left: "10px" },
    rightBtn: { right: "10px" },
  };

  return (
    <div>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.logo}>Resident</div>
        <button
          style={styles.btn}
          onMouseEnter={() => setHoverLogin(true)}
          onMouseLeave={() => setHoverLogin(false)}
        >
          Đăng nhập
        </button>
      </header>

      <div style={styles.container}>
        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarTitle}>Menu</div>
          {residentFunctions.map((func, index) => (
            <div
              key={index}
              style={{
                ...styles.sidebarItem,
                background: hoverIndex === index ? "#1a4fb8" : "transparent",
                color: hoverIndex === index ? "white" : "#1a4fb8",
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <img src={func.icon} style={styles.icon} />
              {func.name}
            </div>
          ))}
        </div>

        {/* MAIN */}
        <div style={styles.main}>
          <div style={styles.leftCol}>
            {/* SLIDESHOW */}
            <div style={styles.slideBox}>
              <img src={newsSlides[slideIndex].image} style={styles.slideImg} />

              <div style={styles.slideCaption}>
                <h3>{newsSlides[slideIndex].title}</h3>
                <small>{newsSlides[slideIndex].date}</small>
                <p>{newsSlides[slideIndex].content}</p>
              </div>

              <div
                style={{ ...styles.navBtn, ...styles.leftBtn }}
                onClick={prevSlide}
              >
                ❮
              </div>
              <div
                style={{ ...styles.navBtn, ...styles.rightBtn }}
                onClick={nextSlide}
              >
                ❯
              </div>
            </div>

            {/* BIỂU ĐỒ 2 ĐƯỜNG */}
            <div
              style={{
                ...styles.card,
                ...(hoverCard === 4 ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoverCard(4)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <div style={styles.cardTitle}>Thống kê chi tiêu cư dân</div>

              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={expenseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="mandatory"
                    stroke="#0a3a8a"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Phí bắt buộc"
                  />

                  <Line
                    type="monotone"
                    dataKey="donate"
                    stroke="#ff7b00"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Phí ủng hộ"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div style={styles.rightCol}>
            {/* Hồ sơ cư dân */}
            <div
              style={{
                ...styles.card,
                ...(hoverCard === 2 ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoverCard(2)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <div style={styles.cardTitle}>Hồ sơ cư dân</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Họ tên
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Nguyễn Văn A
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      CCCD
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      0123456789
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Giới tính
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Nam
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Vai trò
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Thành viên
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Thông tin hộ khẩu */}
            <div
              style={{
                ...styles.card,
                ...(hoverCard === 3 ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoverCard(3)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <div style={styles.cardTitle}>Thông tin hộ khẩu</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Mã hộ khẩu
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      HK123456
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Địa chỉ
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      12 Hòa Bình, Hà Nội
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Chủ hộ
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Nguyễn Văn B
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: "8px",
                        fontWeight: 600,
                      }}
                    >
                      Số thành viên
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                      4
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

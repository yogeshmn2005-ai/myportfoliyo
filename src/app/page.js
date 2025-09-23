"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Layout,
  Button,
  Typography,
  Tag,
  Space,
  Modal,
  Form,
  Input,
  message,
  Progress,
  Row,
  Col,
} from "antd";
import {
  MailOutlined,
  GithubOutlined,
  LinkedinOutlined,
  TwitterOutlined,
  SendOutlined,
  DownloadOutlined,
  RocketOutlined,
  CodeOutlined,
  BulbOutlined,
  ThunderboltOutlined,
  StarOutlined,
  EyeOutlined,
  MenuOutlined,
  CloseOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

// --- THEME & STYLING ---
const THEME = {
  purple: "#7c3aed",
  blue: "#6366f1",
  pink: "#ec4899",
  primaryGradient:
    "linear-gradient(135deg, #7c3aed 0%, #6366f1 40%, #ec4899 100%)",
  softGlass: "rgba(255,255,255,0.08)",
  glassBorder: "rgba(255,255,255,0.18)",
  whiteFaded: "rgba(255,255,255,0.9)",
  subtleText: "rgba(255,255,255,0.8)",
  backdrop: "rgba(0,0,0,0.65)",
};

// --- PORTFOLIO DATA CONFIGURATION ---
// All your personal data is here. Update this object to change the content of your portfolio.
const portfolioData = {
  initials: "YN",
  title: "Creative Full-Stack Developer",
  bio: "I craft digital experiences that blend cutting-edge technology with beautiful, user-centric design. Specializing in modern web applications and AI-powered solutions.",
  resumeUrl: "#", // Add a link to your resume PDF here
  stats: [
    { label: "Projects", value: 50, suffix: "+" },
    { label: "Years", value: 6, suffix: "+" },
    { label: "Satisfaction", value: 100, suffix: "%" },
  ],
  about: {
    description1:
      "I'm a passionate full-stack developer with multiple years of experience creating digital solutions that make a difference. I focus on building scalable, user-centric applications with modern tools.",
    description2:
      "I specialize in modern JavaScript frameworks, cloud technologies, and emerging tech like AI/ML integration. Outside of code, I enjoy exploring new libraries, contributing to open source, and mentoring fellow developers.",
    whatIDo: [
      {
        icon: <CodeOutlined style={{ color: THEME.blue }} />,
        title: "Frontend Development",
        text: "Creating beautiful, responsive user interfaces with React, Next.js, and modern CSS.",
      },
      {
        icon: <ThunderboltOutlined style={{ color: "#339933" }} />,
        title: "Backend Development",
        text: "Building scalable APIs and server-side apps with Node.js, Python, and cloud services.",
      },
      {
        icon: <BulbOutlined style={{ color: THEME.pink }} />,
        title: "Product Strategy",
        text: "Turning ideas into successful products through research, design thinking, and agile development.",
      },
    ],
  },
  socials: [
    { name: "GitHub", url: "https://github.com", icon: <GithubOutlined /> },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: <LinkedinOutlined />,
    },
    { name: "Twitter", url: "https://twitter.com", icon: <TwitterOutlined /> },
  ],
  contact: {
    email: "hello@yourname.dev",
    githubHandle: "@yourhandle",
    linkedinProfile: "@yourprofile",
  },
  skills: [
    { name: "React/Next.js", level: 95, color: THEME.blue },
    { name: "TypeScript", level: 90, color: THEME.purple },
    { name: "Node.js", level: 85, color: "#339933" },
    { name: "Python", level: 80, color: "#3776ab" },
    { name: "UI/UX Design", level: 75, color: THEME.pink },
    { name: "AWS/Cloud", level: 70, color: "#ff9500" },
  ],
  projects: [
    {
      id: 1,
      title: "AI Analytics Dashboard",
      description:
        "Real-time dashboard with machine learning insights and beautiful data visualization.",
      tags: ["React", "Python", "TensorFlow", "D3.js"],
      status: "Live",
      color: `linear-gradient(90deg, ${THEME.purple} 0%, ${THEME.blue} 60%, ${THEME.pink} 100%)`,
      icon: <ThunderboltOutlined />,
      demoUrl: "#", // Use "#" for "coming soon"
      codeUrl: "https://github.com",
    },
    {
      id: 2,
      title: "Blockchain Trading Platform",
      description:
        "Secure cryptocurrency trading platform with real-time market data and portfolio tracking.",
      tags: ["Next.js", "Web3", "Solidity", "Chart.js"],
      status: "Beta",
      color: `linear-gradient(90deg, ${THEME.pink} 0%, ${THEME.blue} 60%, ${THEME.purple} 100%)`,
      icon: <StarOutlined />,
      demoUrl: "https://example.com",
      codeUrl: "https://github.com",
    },
    {
      id: 3,
      title: "Social Media Suite",
      description:
        "All-in-one platform for managing social media accounts with AI-powered content suggestions.",
      tags: ["React Native", "Node.js", "MongoDB", "OpenAI"],
      status: "Development",
      color: `linear-gradient(90deg, ${THEME.blue} 0%, ${THEME.purple} 60%, ${THEME.pink} 100%)`,
      icon: <RocketOutlined />,
      demoUrl: "#", // Use "#" for "coming soon"
      codeUrl: "#", // Use "#" for "coming soon"
    },
  ],
};

// --- REUSABLE COMPONENTS ---

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2.2 + 0.8,
    }));
    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 6
        );
        gradient.addColorStop(0, "rgba(255,255,255,0.08)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
};

const GlassCard = ({ children, style = {}, hoverable = true, ...props }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      style={{
        background: THEME.softGlass,
        backdropFilter: "blur(14px)",
        borderRadius: "20px",
        border: `1px solid ${THEME.glassBorder}`,
        padding: "28px",
        transition: "all 0.28s cubic-bezier(0.4, 0, 0.2, 1)",
        transform:
          hoverable && isHovered
            ? "translateY(-8px) scale(1.02)"
            : "translateY(0) scale(1)",
        boxShadow:
          hoverable && isHovered
            ? "0 30px 60px rgba(0,0,0,0.16), 0 0 0 1px rgba(255,255,255,0.12)"
            : "0 10px 30px rgba(0,0,0,0.12)",
        cursor: hoverable ? "pointer" : "default",
        ...style,
      }}
      onMouseEnter={() => hoverable && setIsHovered(true)}
      onMouseLeave={() => hoverable && setIsHovered(false)}
      {...props}
    >
      {children}
    </div>
  );
};

const FloatingNav = ({ activeSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth <= 768);
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const navItems = [
    { key: "hero", label: "Home", icon: <RocketOutlined /> },
    { key: "about", label: "About", icon: <BulbOutlined /> },
    { key: "skills", label: "Skills", icon: <ThunderboltOutlined /> },
    { key: "projects", label: "Projects", icon: <CodeOutlined /> },
    { key: "contact", label: "Contact", icon: <MailOutlined /> },
  ];

  const NavContent = (
    <Space direction="vertical" size={isMobile ? 24 : 12}>
      {navItems.map((item) => (
        <Button
          key={item.key}
          type={activeSection === item.key ? "primary" : "text"}
          icon={item.icon}
          onClick={() => {
            onNavigate(item.key);
            if (isMobile) setIsOpen(false);
          }}
          style={
            isMobile
              ? {
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid ${THEME.glassBorder}`,
                  color: "white",
                  borderRadius: "12px",
                  width: "220px",
                  height: "56px",
                }
              : {
                  background:
                    activeSection === item.key
                      ? THEME.primaryGradient
                      : "transparent",
                  border: "none",
                  color:
                    activeSection === item.key
                      ? "white"
                      : "rgba(255,255,255,0.85)",
                  borderRadius: "12px",
                  width: "48px",
                  height: "48px",
                }
          }
          title={!isMobile ? item.label : undefined}
          size="large"
        >
          {isMobile ? item.label : ""}
        </Button>
      ))}
    </Space>
  );

  if (isMobile) {
    return (
      <>
        <div
          style={{
            position: "fixed",
            top: "22px",
            right: "22px",
            zIndex: 1000,
          }}
        >
          <GlassCard
            style={{
              padding: "10px",
              background: "rgba(255,255,255,0.12)",
              cursor: "pointer",
            }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <CloseOutlined style={{ color: "white" }} />
            ) : (
              <MenuOutlined style={{ color: "white" }} />
            )}
          </GlassCard>
        </div>
        {isOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.55)",
              backdropFilter: "blur(8px)",
              zIndex: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setIsOpen(false)}
          >
            <GlassCard
              style={{
                padding: "44px",
                textAlign: "center",
                width: "90%",
                maxWidth: 420,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {NavContent}
            </GlassCard>
          </div>
        )}
      </>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        right: "22px",
        transform: "translateY(-50%)",
        zIndex: 1000,
      }}
    >
      <GlassCard
        style={{ padding: "14px", background: "rgba(255,255,255,0.06)" }}
      >
        {NavContent}
      </GlassCard>
    </div>
  );
};

const AnimatedCounter = ({ end, duration = 1800 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(end);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);
  return <span>{count}</span>;
};

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (
          element &&
          scrollPos >= element.offsetTop &&
          scrollPos < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (section) => {
    const element = document.getElementById(section);
    if (element)
      element.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleFormSubmit = async () => {
    message.loading("Sending message...", 1);
    setTimeout(() => {
      message.success("Message sent successfully! I'll get back to you soon.");
      setModalOpen(false);
      form.resetFields();
    }, 1000);
  };

  const handleProjectAction = (url, type) => {
    if (url === "#") {
      message.info(`${type} coming soon!`);
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Layout
      style={{
        minHeight: "100vh",
        overflowX: "hidden",
        background: "transparent",
      }}
    >
      {/* Backgrounds */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: THEME.primaryGradient,
          backgroundSize: "400% 400%",
          animation: "gradientShift 15s ease infinite",
          zIndex: -2,
        }}
      />
      <ParticleBackground />
      <div
        style={{
          position: "fixed",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: -1,
          transform: `translate(${mousePosition.x - 160}px, ${
            mousePosition.y - 160
          }px)`,
          transition: "transform 0.09s ease-out",
        }}
      />

      <FloatingNav activeSection={activeSection} onNavigate={handleNavigate} />

      <Content style={{ padding: 0 }}>
        {/* Hero Section */}
        <section
          id="hero"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            position: "relative",
            padding: "0 24px",
          }}
        >
          <div style={{ maxWidth: "880px", width: "100%" }}>
            <GlassCard
              style={{ textAlign: "center", marginBottom: "48px" }}
              hoverable={false}
            >
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 100%)",
                  border: `2px solid ${THEME.glassBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 28px",
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "white",
                  backdropFilter: "blur(10px)",
                }}
              >
                {portfolioData.initials}
              </div>
              <Title
                level={1}
                style={{
                  color: "white",
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  fontWeight: 800,
                  marginBottom: "20px",
                  background: "linear-gradient(90deg,#fff,#e8eaff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 6px 18px rgba(0,0,0,0.28)",
                }}
              >
                {portfolioData.title}
              </Title>
              <Paragraph
                style={{
                  color: THEME.whiteFaded,
                  fontSize: "18px",
                  marginBottom: "36px",
                  lineHeight: 1.6,
                  maxWidth: "680px",
                  margin: "0 auto 36px",
                }}
              >
                {portfolioData.bio}
              </Paragraph>
              <Space size={16} wrap>
                <Button
                  size="large"
                  style={{
                    background: "#fff",
                    border: "none",
                    borderRadius: "14px",
                    color: THEME.purple,
                    fontWeight: 700,
                    height: "52px",
                    padding: "0 28px",
                    fontSize: "15px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.14)",
                  }}
                  icon={<RocketOutlined />}
                  onClick={() => handleNavigate("projects")}
                >
                  View My Work
                </Button>
                <Button
                  size="large"
                  style={{
                    background: "transparent",
                    border: `2px solid ${THEME.glassBorder}`,
                    borderRadius: "14px",
                    color: "white",
                    fontWeight: 700,
                    height: "52px",
                    padding: "0 28px",
                    fontSize: "15px",
                    backdropFilter: "blur(8px)",
                  }}
                  icon={<MailOutlined />}
                  onClick={() => setModalOpen(true)}
                >
                  Let&apos;s Connect
                </Button>
              </Space>
            </GlassCard>
            <Row gutter={[20, 20]} style={{ marginTop: "56px" }}>
              {portfolioData.stats.map((stat) => (
                <Col xs={8} key={stat.label}>
                  <GlassCard style={{ textAlign: "center", padding: "22px" }}>
                    <Title level={2} style={{ color: "white", margin: 0 }}>
                      <AnimatedCounter end={stat.value} />
                      {stat.suffix}
                    </Title>
                    <Text style={{ color: THEME.subtleText }}>
                      {stat.label}
                    </Text>
                  </GlassCard>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
            <Row gutter={[48, 48]} align="middle">
              <Col xs={24} lg={12}>
                <GlassCard>
                  <Title
                    level={2}
                    style={{ color: "white", marginBottom: "24px" }}
                  >
                    About Me
                  </Title>
                  <Paragraph
                    style={{
                      color: THEME.whiteFaded,
                      fontSize: "16px",
                      lineHeight: 1.8,
                      marginBottom: "18px",
                    }}
                  >
                    {portfolioData.about.description1}
                  </Paragraph>
                  <Paragraph
                    style={{
                      color: THEME.whiteFaded,
                      fontSize: "16px",
                      lineHeight: 1.8,
                      marginBottom: "20px",
                    }}
                  >
                    {portfolioData.about.description2}
                  </Paragraph>
                  <Space size={12}>
                    {portfolioData.socials.map((social) => (
                      <Button
                        key={social.name}
                        icon={social.icon}
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: `1px solid ${THEME.glassBorder}`,
                          color: "white",
                          borderRadius: "10px",
                        }}
                        onClick={() =>
                          handleProjectAction(social.url, "Social Link")
                        }
                      >
                        {social.name}
                      </Button>
                    ))}
                  </Space>
                </GlassCard>
              </Col>
              <Col xs={24} lg={12}>
                <GlassCard>
                  <Title
                    level={3}
                    style={{ color: "white", marginBottom: "20px" }}
                  >
                    What I Do Best
                  </Title>
                  <Space
                    direction="vertical"
                    size={20}
                    style={{ width: "100%" }}
                  >
                    {portfolioData.about.whatIDo.map((item) => (
                      <div key={item.title}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            marginBottom: "10px",
                          }}
                        >
                          {React.cloneElement(item.icon, {
                            style: {
                              ...item.icon.props.style,
                              fontSize: "22px",
                              marginRight: "12px",
                            },
                          })}
                          <Text
                            strong
                            style={{ color: "white", fontSize: "16px" }}
                          >
                            {item.title}
                          </Text>
                        </div>
                        <Text style={{ color: THEME.subtleText }}>
                          {item.text}
                        </Text>
                      </div>
                    ))}
                  </Space>
                </GlassCard>
              </Col>
            </Row>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <Title level={2} style={{ color: "white", marginBottom: "12px" }}>
                Skills & Expertise
              </Title>
              <Paragraph style={{ color: THEME.subtleText, fontSize: "18px" }}>
                Technologies I work with to bring ideas to life
              </Paragraph>
            </div>
            <Row gutter={[20, 20]}>
              {portfolioData.skills.map((skill) => (
                <Col xs={24} md={12} key={skill.name}>
                  <GlassCard hoverable={false}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "12px",
                      }}
                    >
                      <Text strong style={{ color: "white", fontSize: "16px" }}>
                        {skill.name}
                      </Text>
                      <Text style={{ color: THEME.subtleText }}>
                        {skill.level}%
                      </Text>
                    </div>
                    <Progress
                      percent={skill.level}
                      showInfo={false}
                      strokeColor={skill.color}
                      trailColor="rgba(255,255,255,0.1)"
                    />
                  </GlassCard>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <Title level={2} style={{ color: "white", marginBottom: "12px" }}>
                Featured Projects
              </Title>
              <Paragraph style={{ color: THEME.subtleText, fontSize: "18px" }}>
                Some of my recent work that I&apos;m proud of
              </Paragraph>
            </div>
            <Row gutter={[28, 28]}>
              {portfolioData.projects.map((project) => (
                <Col xs={24} lg={8} key={project.id}>
                  <GlassCard
                    style={{
                      height: "100%",
                      background: "rgba(255,255,255,0.06)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                    hoverable={false}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "6px",
                        background: project.color,
                      }}
                    />
                    <div
                      style={{
                        marginBottom: "18px",
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                      }}
                    >
                      <div style={{ flexGrow: 1 }}>
                        <div
                          style={{
                            width: "60px",
                            height: "60px",
                            borderRadius: "14px",
                            background: project.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontSize: "24px",
                            marginBottom: "16px",
                          }}
                        >
                          {project.icon}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                          }}
                        >
                          <Title
                            level={4}
                            style={{ color: "white", margin: 0 }}
                          >
                            {project.title}
                          </Title>
                          <Tag
                            color={
                              project.status === "Live"
                                ? "success"
                                : project.status === "Beta"
                                ? "processing"
                                : "default"
                            }
                            style={{ borderRadius: "10px" }}
                          >
                            {project.status}
                          </Tag>
                        </div>
                        <Paragraph
                          style={{
                            color: THEME.subtleText,
                            marginBottom: "16px",
                          }}
                        >
                          {project.description}
                        </Paragraph>
                        <Space
                          size={[8, 8]}
                          wrap
                          style={{ marginBottom: "18px" }}
                        >
                          {project.tags.map((tag) => (
                            <Tag
                              key={tag}
                              style={{
                                background: "rgba(255,255,255,0.06)",
                                color: THEME.whiteFaded,
                                border: `1px solid ${THEME.glassBorder}`,
                                borderRadius: "8px",
                              }}
                            >
                              {tag}
                            </Tag>
                          ))}
                        </Space>
                      </div>
                      <Space>
                        <Button
                          icon={<EyeOutlined />}
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: `1px solid ${THEME.glassBorder}`,
                            color: "white",
                            borderRadius: "8px",
                          }}
                          onClick={() =>
                            handleProjectAction(project.demoUrl, "Live demo")
                          }
                        >
                          Demo
                        </Button>
                        <Button
                          icon={<GithubOutlined />}
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: `1px solid ${THEME.glassBorder}`,
                            color: "white",
                            borderRadius: "8px",
                          }}
                          onClick={() =>
                            handleProjectAction(project.codeUrl, "Source code")
                          }
                        >
                          Code
                        </Button>
                      </Space>
                    </div>
                  </GlassCard>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "80px 24px",
          }}
        >
          <div style={{ maxWidth: "880px", margin: "0 auto", width: "100%" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <Title level={2} style={{ color: "white", marginBottom: "12px" }}>
                Let&apos;s Create Something Amazing
              </Title>
              <Paragraph style={{ color: THEME.subtleText, fontSize: "18px" }}>
                Ready to bring your ideas to life? Let&apos;s discuss your next
                project.
              </Paragraph>
            </div>
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} md={12}>
                <GlassCard>
                  <Title
                    level={4}
                    style={{ color: "white", marginBottom: "18px" }}
                  >
                    Get In Touch
                  </Title>
                  <Space
                    direction="vertical"
                    size={18}
                    style={{ width: "100%" }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <MailOutlined
                        style={{
                          color: THEME.blue,
                          fontSize: "18px",
                          marginRight: "12px",
                        }}
                      />
                      <div>
                        <Text
                          strong
                          style={{ color: "white", display: "block" }}
                        >
                          Email
                        </Text>
                        <Text style={{ color: THEME.subtleText }}>
                          {portfolioData.contact.email}
                        </Text>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <GithubOutlined
                        style={{
                          color: THEME.blue,
                          fontSize: "18px",
                          marginRight: "12px",
                        }}
                      />
                      <div>
                        <Text
                          strong
                          style={{ color: "white", display: "block" }}
                        >
                          GitHub
                        </Text>
                        <Text style={{ color: THEME.subtleText }}>
                          {portfolioData.contact.githubHandle}
                        </Text>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <LinkedinOutlined
                        style={{
                          color: THEME.blue,
                          fontSize: "18px",
                          marginRight: "12px",
                        }}
                      />
                      <div>
                        <Text
                          strong
                          style={{ color: "white", display: "block" }}
                        >
                          LinkedIn
                        </Text>
                        <Text style={{ color: THEME.subtleText }}>
                          {portfolioData.contact.linkedinProfile}
                        </Text>
                      </div>
                    </div>
                  </Space>
                </GlassCard>
              </Col>
              <Col xs={24} md={12}>
                <GlassCard>
                  <Title
                    level={4}
                    style={{ color: "white", marginBottom: "18px" }}
                  >
                    Quick Actions
                  </Title>
                  <Space
                    direction="vertical"
                    size={12}
                    style={{ width: "100%" }}
                  >
                    <Button
                      size="large"
                      block
                      style={{
                        background: THEME.primaryGradient,
                        border: "none",
                        borderRadius: "12px",
                        color: "white",
                        height: "48px",
                        fontWeight: 700,
                      }}
                      icon={<MailOutlined />}
                      onClick={() => setModalOpen(true)}
                    >
                      Send Message
                    </Button>
                    <Button
                      size="large"
                      block
                      style={{
                        background: "transparent",
                        border: `1px solid ${THEME.glassBorder}`,
                        borderRadius: "12px",
                        color: "white",
                        height: "48px",
                        fontWeight: 700,
                      }}
                      icon={<DownloadOutlined />}
                      onClick={() =>
                        handleProjectAction(
                          portfolioData.resumeUrl,
                          "Resume download"
                        )
                      }
                    >
                      Download Resume
                    </Button>
                    <Button
                      size="large"
                      block
                      style={{
                        background: "transparent",
                        border: `1px solid ${THEME.glassBorder}`,
                        borderRadius: "12px",
                        color: "white",
                        height: "48px",
                        fontWeight: 700,
                      }}
                      icon={<ArrowRightOutlined />}
                      onClick={() => handleNavigate("projects")}
                    >
                      View All Projects
                    </Button>
                  </Space>
                </GlassCard>
              </Col>
            </Row>
          </div>
        </section>
      </Content>

      {/* Contact Modal */}
      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        centered
        width={640}
        styles={{
          mask: { background: THEME.backdrop, backdropFilter: "blur(12px)" },
          content: {
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(18px)",
            border: `1px solid ${THEME.glassBorder}`,
            borderRadius: "16px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
          },
        }}
      >
        <div style={{ padding: "26px" }}>
          <Title
            level={3}
            style={{
              color: "white",
              textAlign: "center",
              marginBottom: "24px",
            }}
          >
            Let&apos;s Start a Conversation
          </Title>
          <Form
            form={form}
            onFinish={handleFormSubmit}
            layout="vertical"
            size="large"
          >
            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="name"
                  label={<Text style={{ color: "white" }}>Full Name</Text>}
                  rules={[
                    { required: true, message: "Please enter your name" },
                  ]}
                >
                  <Input
                    placeholder="Your name"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: `1px solid ${THEME.glassBorder}`,
                      borderRadius: "8px",
                      color: "white",
                    }}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="email"
                  label={<Text style={{ color: "white" }}>Email</Text>}
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input
                    placeholder="your@email.com"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: `1px solid ${THEME.glassBorder}`,
                      borderRadius: "8px",
                      color: "white",
                    }}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="subject"
              label={<Text style={{ color: "white" }}>Subject</Text>}
              rules={[{ required: true, message: "Please enter a subject" }]}
            >
              <Input
                placeholder="Project collaboration"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid ${THEME.glassBorder}`,
                  borderRadius: "8px",
                  color: "white",
                }}
              />
            </Form.Item>
            <Form.Item
              name="message"
              label={<Text style={{ color: "white" }}>Message</Text>}
              rules={[{ required: true, message: "Please enter your message" }]}
            >
              <Input.TextArea
                rows={5}
                placeholder="Tell me about your project ideas..."
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid ${THEME.glassBorder}`,
                  borderRadius: "8px",
                  color: "white",
                  resize: "none",
                }}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0, marginTop: "12px" }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                style={{
                  background: THEME.primaryGradient,
                  border: "none",
                  borderRadius: "12px",
                  height: "50px",
                  fontSize: "16px",
                  fontWeight: 700,
                }}
                icon={<SendOutlined />}
              >
                Send Message
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>

      <style jsx global>{`
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .ant-input::placeholder,
        .ant-input-affix-wrapper input::placeholder {
          color: rgba(255, 255, 255, 0.5) !important;
        }
        .ant-form-item-label > label {
          color: white !important;
        }
        .ant-modal-content {
          background: rgba(255, 255, 255, 0.06) !important;
          backdrop-filter: blur(18px) !important;
        }
        body {
          overflow-x: hidden;
          background: transparent;
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(43, 28, 212, 0.28);
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(149, 23, 217, 0.44);
        }
      `}</style>
    </Layout>
  );
}

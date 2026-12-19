"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ExternalLink,
  Shield,
  Code,
  Database,
  Server,
  Terminal,
  Award,
  Briefcase,
  GraduationCap,
  User,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Script from "next/script"

const credlyBadges = [
  { id: "1d7ada6c-3688-4609-88e1-b54399fcf78c", name: "AWS Certified Cloud Practitioner" },
  { id: "85f78c06-65a3-4820-b1da-9c82162f9d38", name: "Fortinet Certified Associate Cybersecurity" },
  { id: "eb1e31aa-2fee-460a-a185-fb6dee6095f8", name: "Fortinet Certified Fundamentals Cybersecurity" },
  { id: "f154692d-7264-4a7c-bd76-131b5115d9f8", name: "Fortinet FortiGate 7.6 Operator" },
  { id: "428ae2f4-5b6c-4885-9440-2893e868e112", name: "Fortinet NSE 3 Certified in Cybersecurity" },
  { id: "61247276-bb8f-4ef7-a34f-da450d06622e", name: "Fortinet NSE 2 Certified in Cybersecurity" },
  { id: "6bb466f7-52f0-4e82-a92d-b458d121e52d", name: "Fortinet NSE 1 Certified in Cybersecurity" },
  { id: "dc843dfa-c7bd-4772-96d6-a82d1c7a1731", name: "Ethical Hacker" },
  { id: "f44e2ed2-57f0-45df-8e94-340210e5411a", name: "Introduction to Cybersecurity" },
  { id: "fcc03a63-4588-4989-b2a2-31c97cac5c65", name: "Technical Introduction to Cybersecurity 3.0" },
  { id: "eff36975-13a0-4da2-b3ea-dca127c7b225", name: "Getting Started in Cybersecurity 3.0" },
  { id: "a0faba30-de9f-4626-80fb-c3264b6e5cdd", name: "Introduction to the Threat Landscape 3.0" },
]

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [matrixNumbers, setMatrixNumbers] = useState<string[][]>(
    Array(20).fill(Array(20).fill("0"))
  )

  useEffect(() => {
    setIsLoaded(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)

    // Actualizar números Matrix
    const interval = setInterval(() => {
      setMatrixNumbers(prev =>
        prev.map(col => col.map(() => Math.random() > 0.5 ? "1" : "0"))
      )
    }, 1000)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const handleSmoothScroll = (e: Event) => {
      e.preventDefault()
      const target = e.target as HTMLAnchorElement
      const id = target.getAttribute("href")?.substring(1)
      if (id) {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
          setIsMobileMenuOpen(false) // Close mobile menu after navigation
        }
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach((link) => link.addEventListener("click", handleSmoothScroll))

    return () => {
      links.forEach((link) => link.removeEventListener("click", handleSmoothScroll))
    }
  }, [])

  const skills = {
    languages: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Python", "SQL"],
    frameworks: ["Node.js", "FastAPI", "Playwright", "Docker"],
    databases: ["MySQL", "PostgreSQL", "MongoDB"],
    security: ["Metasploit", "Burp Suite", "Aircrack-ng", "Kali Linux", "Nmap", "Wifite", "Fortinet", "Pila ELK"],
    tools: ["GitHub", "GitLab", "Vercel", "Trello", "Notion", "SonarQube"],
  }

  const experience = [
    {
      title: "Analista de Ciberseguridad / SOC Specialist",
      company: "Universidad Nacional del Nordeste (UNNE)",
      location: "Corrientes, Argentina",
      period: "Jul 2025 – Sep 2026",
      description:
        "Integré el equipo del SOC, alineando controles y procedimientos operativos con ISO 27001. Diseñé planes de remediación automatizados, supervisé la integridad de backups y monitoreé activos críticos con dashboards en Pila ELK y Wazuh.",
    },
    {
      title: "Pasante DevOps",
      company: "ZConsulting S.R.L.",
      location: "Corrientes, Argentina",
      period: "Mar 2026 – Ago 2026",
      description:
        "Administré infraestructura IT en Linux y Windows Server. Desplegué y orquesté aplicaciones con Docker, gestioné entornos de virtualización y administré recursos en la nube con Terraform.",
    },
    {
      title: "Project Manager Jr.",
      company: "Quadracode",
      location: "Corrientes, Argentina",
      period: "Feb 2025 – Nov 2025",
      description:
        "Lideré proyectos de desarrollo de software a medida como nexo técnico del equipo, relevando requerimientos funcionales y aplicando metodologías ágiles (Scrum/Kanban).",
    },
    {
      title: "Técnico en Hardware y Software",
      company: "Trabajo Independiente",
      location: "Autónomo / Freelance",
      period: "2020 – 2024",
      description:
        "Diagnóstico y reparación de hardware. Instalación, configuración y mantenimiento de sistemas operativos y software.",
    },
    {
      title: "Educación",
      company: "Universidad de la Cuenca del Plata (UCP)",
      location: "Corrientes, Argentina",
      period: "2022 – 2026",
      description:
        "Ingeniería en Sistemas de Información. Recibido en diciembre de 2026.",
      extra: true,
    },
  ]

  const handleDownloadCV = () => {
    // Create a link element and trigger download
    const link = document.createElement("a")
    link.href = "/CV_Jorge_Santiago_Suarez.pdf"
    link.download = "CV_Jorge_Santiago_Suarez.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-black text-green-400 overflow-x-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255, 0, 0.1) 0%, transparent 50%)`,
          }}
        />
        {/* Matrix-like falling characters */}
        <div className="absolute inset-0 overflow-hidden opacity-10" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-green-400 text-sm font-mono"
              style={{ left: `${i * 5}%` }}
              animate={{
                y: ["-100vh", "100vh"],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                delay: Math.random() * 5,
              }}
            >
              {Array.from({ length: 20 }).map((_, j) => (
                <div key={j} className="mb-2">
                  {matrixNumbers[i][j]}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-green-400/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.a
              href="#hero"
              className="text-lg md:text-xl font-bold text-green-400 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            >
              {"<Santiago />"}
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6">
              {["Acerca de mí", "Habilidades", "Experiencia", "Proyectos", "Contacto"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-").replace("ó", "o").replace("í", "i")}`}
                  className="hover:text-green-300 transition-colors cursor-pointer text-sm lg:text-base"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-green-400"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden mt-4 pb-4 border-t border-green-400/20"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex flex-col space-y-4 pt-4">
                {["Acerca de mí", "Habilidades", "Experiencia", "Proyectos", "Contacto"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s+/g, "-").replace("ó", "o").replace("í", "i")}`}
                    className="text-green-400 hover:text-green-300 transition-colors cursor-pointer text-center py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center z-10 px-4">
        <div className="container mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-bold mb-6"
              animate={{
                textShadow: ["0 0 10px #00ff00", "0 0 20px #00ff00", "0 0 10px #00ff00"],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              Hola, soy{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 block sm:inline">
                Santiago
              </span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              >
                _
              </motion.span>
            </motion.h1>

            <motion.div
              className="text-base sm:text-lg lg:text-xl mb-8 font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="mb-2">{">"} Ingeniero en Sistemas de Información</div>
              <div className="mb-2">{">"} DevOpSec</div>
              <div className="mb-2">{">"} Analista SOC</div>
              <div className="text-green-300">{">"} Analista de Ciberseguridad</div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Button
                asChild
                className="bg-green-400 text-black hover:bg-green-300 transition-all duration-300 w-full sm:w-auto"
              >
                <a href="#contacto">
                  <Terminal className="mr-2 h-4 w-4" />
                  Contactar
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black w-full sm:w-auto"
              >
                <a href="/CV_Jorge_Santiago_Suarez.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              className="flex justify-center sm:justify-start space-x-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              {[
                { icon: Github, href: "https://github.com/Santiago-sz", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/jorge-santiago-suarez-ctes", label: "LinkedIn" },
                {
                  icon: Award,
                  href: "https://www.credly.com/users/jorge-santiago-suarez/badges#credly",
                  label: "Credly",
                },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 border border-green-400/30 rounded-lg hover:border-green-400 hover:bg-green-400/10 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative max-w-md mx-auto lg:max-w-none mt-20 sm:mt-0">
              <Image
                src="/hero-bg.png"
                alt="Santiago working on cybersecurity"
                width={600}
                height={400}
                className="rounded-lg border border-green-400/30 w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
              <motion.div
                className="absolute inset-0 border-2 border-green-400/50 rounded-lg"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(0, 255, 0, 0.3)",
                    "0 0 40px rgba(0, 255, 0, 0.5)",
                    "0 0 20px rgba(0, 255, 0, 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="acerca-de-mi" className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-12 text-center w-full flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {"<Acerca de Mí />"}
          </motion.h2>

          <div className="flex flex-col gap-8 items-center w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm w-full">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center justify-center text-center text-lg sm:text-xl">
                    <User className="mr-2 h-5 w-5" />
                    Acerca de Mí
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 flex flex-col items-center text-center">
                  <p className="mb-4 text-sm sm:text-base">
                    Ingeniero en Sistemas de Información orientado a la ciberseguridad y la optimización inteligente de procesos. Experto en integrar seguridad desde el diseño (Security by Design) utilizando marcos internacionales como NIST y OWASP. Cuento con una trayectoria híbrida en desarrollo de software y automatizaciones avanzadas con IA, transformando infraestructuras críticas en sistemas eficientes, seguros y escalables.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="outline" className="border-green-400 text-green-400 text-xs sm:text-sm">
                      DevOpSec
                    </Badge>
                    <Badge variant="outline" className="border-green-400 text-green-400 text-xs sm:text-sm">
                      IA y Automatización
                    </Badge>
                    <Badge variant="outline" className="border-green-400 text-green-400 text-xs sm:text-sm">
                      Cybersecurity
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            {/* Insignias de Credly (widget oficial, auto-verificado) */}
            <div className="w-full flex justify-center">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-6 mt-4 w-full max-w-3xl place-items-center">
                {credlyBadges.map((badge, index) => (
                  <motion.div
                    key={badge.id}
                    className="w-[150px] h-[270px] rounded-lg overflow-hidden bg-white border border-green-400/30"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                  >
                    <div
                      data-iframe-width="150"
                      data-iframe-height="270"
                      data-share-badge-id={badge.id}
                      data-share-badge-host="https://www.credly.com"
                      title={badge.name}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
            <Script src="https://cdn.credly.com/assets/utilities/embed.js" strategy="lazyOnload" />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="pt-24 sm:pt-28 py-12 sm:py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {"<Habilidades />"}
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full items-center flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center capitalize text-lg sm:text-xl">
                      {category === "languages" && <Code className="mr-2 h-5 w-5" />}
                      {category === "frameworks" && <Server className="mr-2 h-5 w-5" />}
                      {category === "databases" && <Database className="mr-2 h-5 w-5" />}
                      {category === "security" && <Shield className="mr-2 h-5 w-5" />}
                      {category === "tools" && <Terminal className="mr-2 h-5 w-5" />}
                      {category.replace(/([A-Z])/g, " $1").trim()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill, skillIndex) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.1 + skillIndex * 0.05,
                          }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge
                            variant="outline"
                            className="border-green-400/50 text-green-400 hover:bg-green-400/10 text-xs sm:text-sm"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experiencia" className="pt-24 sm:pt-28 py-12 sm:py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {"<Experiencia />"}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                className={exp.extra ? "md:col-span-2" : undefined}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                          {exp.extra ? (
                            <GraduationCap className="mr-2 h-5 w-5" />
                          ) : (
                            <Briefcase className="mr-2 h-5 w-5" />
                          )}
                          {exp.title}
                        </CardTitle>
                        <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                          {exp.company} • {exp.location}
                        </CardDescription>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-green-400 text-green-400 text-xs sm:text-sm self-start"
                      >
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm sm:text-base">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="pt-24 sm:pt-28 py-12 sm:py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {"<Proyectos />"}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Proyecto Losas Basquet */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      Losas Basquet
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Plataforma Institucional & Gestión Deportiva
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Desarrollo a medida para un equipo de básquetbol en Andorra, enfocado en eficiencia y escalabilidad. Solución web diseñada para centralizar la presencia digital del club. Se priorizó una arquitectura ligera y profesional, preparada para una futura fase de expansión que incluirá un módulo de pagos automatizados para socios.
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Stack Tecnológico:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        React (Vite)
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        TypeScript
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        NodeMailer
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://www.lossabasquet.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      Ver Proyecto <ExternalLink className="ml-2 h-4 w-4" />
                    </motion.a>
                    <motion.a
                      href="https://github.com/Santiago-sz/PageLossa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors text-sm border border-gray-600 rounded-md px-3 py-1 hover:border-gray-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Github className="mr-2 h-4 w-4" /> Repositorio
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Proyecto Partido YA */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      Partido YA
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Sistema de Gestión de Complejos Deportivos
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Plataforma integral para la reserva de canchas y control de inventario en tiempo real. Aplicación diseñada para digitalizar la operación de complejos deportivos. Permite a los usuarios visualizar la disponibilidad de canchas en tiempo real y realizar alquileres, mientras que los administradores pueden gestionar el stock de productos y servicios.
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Stack Tecnológico:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Next.js
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        TypeScript
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Node.js
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Prisma ORM
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        PostgreSQL
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Railway
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://www.partidoya.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      Ver Proyecto <ExternalLink className="ml-2 h-4 w-4" />
                    </motion.a>
                    <motion.a
                      href="https://github.com/Nicoargento11/proyecto-cancha-front"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors text-sm border border-gray-600 rounded-md px-3 py-1 hover:border-gray-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Github className="mr-2 h-4 w-4" /> Front
                    </motion.a>
                    <motion.a
                      href="https://github.com/Nicoargento11/partidos-ya-backend"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors text-sm border border-gray-600 rounded-md px-3 py-1 hover:border-gray-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Github className="mr-2 h-4 w-4" /> Back
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Proyecto FortiGate Operator */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      FortiGate Operator
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Documentación y Traducción Técnica
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Traducción integral y síntesis técnica del curso oficial para la gestión de Firewalls de Próxima Generación (NGFW). Con el objetivo de profundizar en la administración de seguridad perimetral, realicé la traducción completa del inglés al español y la documentación técnica de la interfaz gráfica (GUI) de FortiGate.
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Capacidades demostradas:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Políticas de Firewall
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Perfiles de Seguridad
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        SD-WAN
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        VPNs
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Análisis de Logs
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Valor Agregado:</h4>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Creación de un recurso educativo accesible para la comunidad hispanohablante, facilitando el aprendizaje sobre la implementación de soluciones Fortinet.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://github.com/Santiago-sz/Apuntes_Curso_FortiGate_Operator"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors text-sm border border-gray-600 rounded-md px-3 py-1 hover:border-gray-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Github className="mr-2 h-4 w-4" /> Repositorio
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Proyecto Ciberseguridad UNNE */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      Ciberseguridad & Impacto Social
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Programa de Formación en Ciberseguridad (UNNE)
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Co-creación de un programa educativo dividido en dos niveles, diseñado para capacitar a la comunidad en la prevención de amenazas digitales y buenas prácticas de seguridad informática. El contenido fue estructurado para ser accesible, gratuito y de alta calidad pedagógica.
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Nivel Básico:</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mb-2">
                      Introducción a la higiene digital, gestión de contraseñas, identificación de Phishing y protección de datos personales.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Higiene Digital
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Phishing
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Protección de Datos
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Nivel Avanzado:</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mb-2">
                      Profundización en arquitecturas de red seguras, respuesta ante incidentes, análisis de vulnerabilidades y normativas de seguridad.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Redes Seguras
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Respuesta a Incidentes
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Vulnerabilidades
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Impacto:</h4>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Un recurso de acceso libre que fortalece la cultura de la seguridad en el ámbito académico y civil.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://virtual.unne.edu.ar/SIED-UV/cursos/programa-de-formacion-en-ciberseguridad-nivel-basico/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      Certificación Básica <ExternalLink className="ml-2 h-4 w-4" />
                    </motion.a>
                    <motion.a
                      href="https://virtual.unne.edu.ar/SIED-UV/cursos/programa-de-formacion-en-ciberseguridad-nivel-avanzado/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      Certificación Avanzada <ExternalLink className="ml-2 h-4 w-4" />
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Proyecto SIEM Wazuh */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      SIEM Wazuh
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Infraestructura de Seguridad & Monitoreo
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Implementación de una solución centralizada para la gestión de eventos de seguridad y cumplimiento. Configuración y despliegue completo de un servidor Wazuh para el monitoreo de endpoints, con instalación y vinculación de agentes en múltiples ordenadores.
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Capacidades Técnicas:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Hardening de Servidor
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Despliegue de Agentes
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Alertas en Tiempo Real
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        FIM
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Detección de Vulnerabilidades
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Políticas de Seguridad
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Funcionalidades:</h4>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Recolección centralizada de logs, detección de vulnerabilidades, monitoreo de integridad de archivos (FIM) y respuesta ante incidentes detectados por el sistema.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://documentation.wazuh.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      Documentación Wazuh <ExternalLink className="ml-2 h-4 w-4" />
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Proyecto DCC - Micro-Certificaciones */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm h-full hover:border-green-400 transition-all duration-300">
                <CardHeader>
                  <div>
                    <CardTitle className="text-green-400 flex items-center text-lg sm:text-xl">
                      <Code className="mr-2 h-5 w-5" />
                      Micro-Certificaciones DCC
                    </CardTitle>
                    <CardDescription className="text-gray-300 mt-1 text-sm sm:text-base">
                      Credenciales Verificables & Self-Sovereign Identity
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm sm:text-base">
                    Desarrollo y despliegue de una arquitectura distribuida para la emisión y verificación de credenciales académicas inmutables. Como arquitecto y desarrollador del sistema, diseñé e implementé un entorno basado en el modelo de Self-Sovereign Identity (SSI).
                  </p>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Implementación Técnica:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Ed25519
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        JSON-LD
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Verifiable Credentials
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        W3C Standards
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        DIDs
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Orquestación & DevOps:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-blue-400/50 text-blue-400 text-xs">
                        Docker Compose
                      </Badge>
                      <Badge variant="outline" className="border-blue-400/50 text-blue-400 text-xs">
                        Nginx
                      </Badge>
                      <Badge variant="outline" className="border-blue-400/50 text-blue-400 text-xs">
                        PostgreSQL
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-2 text-sm">Stack Tecnológico:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        TypeScript
                      </Badge>
                      <Badge variant="outline" className="border-green-400/50 text-green-400 text-xs">
                        Node.js
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <motion.a
                      href="https://github.com/digitalcredentials"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors text-sm border border-gray-600 rounded-md px-3 py-1 hover:border-gray-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Github className="mr-2 h-4 w-4" /> DCC Consortium
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-12 sm:py-20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {"<Contacto />"}
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg sm:text-xl text-gray-300 mb-8">
                ¿Interesado en colaborar o necesitas servicios de pentesting? ¡Hablemos!
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "santiagosuarezjss@gmail.com",
                  href: "mailto:santiagosuarezjss@gmail.com",
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: "Santiago-sz",
                  href: "https://github.com/Santiago-sz",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "jorge-santiago-suarez-ctes",
                  href: "https://www.linkedin.com/in/jorge-santiago-suarez-ctes",
                },
              ].map(({ icon: Icon, label, value, href }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="bg-gray-900/50 border-green-400/30 backdrop-blur-sm hover:border-green-400 transition-all duration-300 h-full">
                    <CardContent className="p-4 sm:p-6 text-center">
                      <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-green-400 mx-auto mb-4" />
                      <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-2">{label}</h3>
                      {label === "Email" ? (
                        <div className="flex flex-col items-center gap-2">
                          <p className="text-gray-300 text-xs sm:text-sm whitespace-nowrap overflow-x-auto">
                            santiagosuarezjss@gmail.com
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-green-400 text-black hover:bg-green-300 text-xs px-2 py-1 h-auto"
                            onClick={(e) => {
                              e.preventDefault();
                              navigator.clipboard.writeText(value);
                              const button = e.currentTarget;
                              const originalText = button.textContent;
                              button.textContent = "¡Copiado!";
                              setTimeout(() => {
                                button.textContent = originalText;
                              }, 2000);
                            }}
                          >
                            Copiar
                          </Button>
                        </div>
                      ) : (
                        <p className="text-gray-300 text-xs sm:text-sm break-all">{value}</p>
                      )}
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-green-400/20 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.p
            className="text-gray-400 text-sm sm:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            © 2026 Santiago Suarez.
          </motion.p>
        </div>
      </footer>
    </div>
  )
}

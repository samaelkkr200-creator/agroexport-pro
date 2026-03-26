import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  CheckCircle,
  ChevronDown,
  Loader2,
  MapPin,
  Search,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const GOLD = "oklch(0.68 0.13 72)";
const BLACK = "#0A0A0A";

const PRODUCTS = [
  {
    id: 1,
    name: "Premium Wheat",
    category: "GRAIN",
    image: "/assets/generated/product-wheat.dim_600x400.jpg",
    description:
      "High-protein hard wheat, ideal for flour milling and bread production",
  },
  {
    id: 2,
    name: "Basmati Rice",
    category: "GRAIN",
    image: "/assets/generated/product-rice.dim_600x400.jpg",
    description:
      "Long-grain aromatic basmati, aged to perfection for superior texture",
  },
  {
    id: 3,
    name: "Golden Corn",
    category: "GRAIN",
    image: "/assets/generated/product-corn.dim_600x400.jpg",
    description:
      "Non-GMO yellow corn for food processing and industrial applications",
  },
  {
    id: 4,
    name: "Soybeans",
    category: "PULSE",
    image: "/assets/generated/product-soybeans.dim_600x400.jpg",
    description:
      "High-oil content soybeans, perfect for oil extraction and animal feed",
  },
  {
    id: 5,
    name: "Premium Spices",
    category: "SPICE",
    image: "/assets/generated/product-spices.dim_600x400.jpg",
    description:
      "Curated blend of saffron, turmeric, cardamom and premium spice exports",
  },
  {
    id: 6,
    name: "Red Lentils",
    category: "PULSE",
    image: "/assets/generated/product-lentils.dim_600x400.jpg",
    description:
      "Machine-cleaned split red lentils with consistent size and color grade",
  },
];

const REGIONS = [
  {
    name: "Europe",
    desc: "Germany, France, UK, Netherlands and 8 more markets",
  },
  {
    name: "Middle East",
    desc: "UAE, Saudi Arabia, Kuwait, Qatar and key Gulf markets",
  },
  { name: "Southeast Asia", desc: "Vietnam, Indonesia, Thailand, Philippines" },
  {
    name: "North America",
    desc: "USA, Canada — direct and broker partnerships",
  },
  {
    name: "Africa",
    desc: "Egypt, Nigeria, Kenya, South Africa and growing markets",
  },
  { name: "South Asia", desc: "India, Bangladesh, Sri Lanka, Pakistan" },
];

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "PRODUCTS", href: "#products" },
  { label: "SERVICES", href: "#services" },
  { label: "GLOBAL REACH", href: "#reach" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

const SERVICES = [
  {
    Icon: Award,
    title: "Quality Assurance",
    desc: "ISO-certified testing and grading for every shipment. Rigorous quality control from farm to port ensures world-class product consistency.",
  },
  {
    Icon: Truck,
    title: "Global Logistics",
    desc: "End-to-end freight forwarding and customs clearance. Our expert team manages documentation, compliance, and timely delivery worldwide.",
  },
  {
    Icon: Search,
    title: "Custom Sourcing",
    desc: "Bespoke procurement tailored to your exact specifications. We source, grade, and deliver commodities that match your exact requirements.",
  },
];

export default function App() {
  const { actor } = useActor();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = [
        "contact",
        "about",
        "reach",
        "services",
        "products",
        "home",
      ];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("Please fill in all required fields.");
      return;
    }
    if (!actor) {
      setFormError("Not connected. Please refresh and try again.");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submitInquiry(
        formData.name,
        formData.email,
        formData.company,
        formData.message,
      );
      setSubmitted(true);
      toast.success("Inquiry submitted successfully!");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch {
      setFormError("Failed to submit inquiry. Please try again.");
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Toaster position="top-right" />

      {/* Utility Bar */}
      <div
        className="hidden md:block border-b py-2 px-4"
        style={{
          backgroundColor: BLACK,
          borderColor: "oklch(0.68 0.13 72 / 0.25)",
        }}
      >
        <p
          className="text-center text-xs letter-wide font-inter"
          style={{ color: GOLD }}
        >
          Premium Agricultural Exports &nbsp;|&nbsp; ISO Certified &nbsp;|&nbsp;
          info@agroexportpro.com &nbsp;|&nbsp; +1 (800) 000-0000
        </p>
      </div>

      {/* Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? "backdrop-blur-md shadow-lg" : ""}`}
        style={{
          backgroundColor: "rgba(10,10,10,0.97)",
          borderColor: "oklch(0.68 0.13 72 / 0.2)",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <span className="text-2xl">&#127806;</span>
            <span
              className="font-playfair font-bold text-xl tracking-widest"
              style={{ color: GOLD }}
            >
              AGROEXPORT PRO
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="font-inter text-xs tracking-widest transition-colors duration-200"
                style={{
                  color:
                    activeSection === link.href.replace("#", "")
                      ? GOLD
                      : "rgba(255,255,255,0.65)",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            data-ocid="nav.primary_button"
            className="hidden lg:inline-flex items-center px-5 py-2 border text-xs font-inter tracking-widest font-semibold transition-all duration-200"
            style={{ borderColor: GOLD, color: GOLD }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = GOLD;
              (e.currentTarget as HTMLElement).style.color = BLACK;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "transparent";
              (e.currentTarget as HTMLElement).style.color = GOLD;
            }}
          >
            REQUEST QUOTE
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-wheat.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.62) 50%, rgba(0,0,0,0.88) 100%)",
          }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16" style={{ backgroundColor: GOLD }} />
              <span
                className="text-xs font-inter tracking-[0.3em] uppercase"
                style={{ color: GOLD }}
              >
                Since 2009
              </span>
              <div className="h-px w-16" style={{ backgroundColor: GOLD }} />
            </div>

            <p className="text-sm font-inter tracking-[0.35em] uppercase text-white/70 mb-3">
              Excellence in
            </p>

            <h1
              className="font-playfair text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
              style={{ letterSpacing: "0.05em" }}
            >
              Global Agricultural
              <br />
              <span style={{ color: GOLD }}>Exports</span>
            </h1>

            <p className="font-inter text-lg text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed">
              Connecting premium harvest to world markets with integrity and
              precision
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#products"
                data-ocid="hero.primary_button"
                className="px-8 py-3 font-inter text-sm tracking-widest font-semibold transition-all duration-200 hover:brightness-110"
                style={{ backgroundColor: GOLD, color: BLACK }}
              >
                EXPLORE PRODUCTS
              </a>
              <a
                href="#contact"
                data-ocid="hero.secondary_button"
                className="px-8 py-3 font-inter text-sm tracking-widest border border-white text-white hover:bg-white/10 transition-all duration-200"
              >
                CONTACT US
              </a>
            </div>
          </motion.div>

          <motion.a
            href="#stats"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <span className="text-xs font-inter tracking-widest text-white/35">
              SCROLL
            </span>
            <ChevronDown className="w-4 h-4 text-white/35" />
          </motion.a>
        </div>
      </section>

      {/* Stats Bar */}
      <section
        id="stats"
        className="py-14 border-y"
        style={{
          backgroundColor: "#111111",
          borderColor: "oklch(0.68 0.13 72 / 0.2)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "25+", label: "Countries Served" },
            { value: "50,000+", label: "Metric Tons Exported" },
            { value: "15+", label: "Years Experience" },
            { value: "200+", label: "Global Clients" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div
                className="font-playfair text-4xl font-bold mb-1"
                style={{ color: GOLD }}
              >
                {stat.value}
              </div>
              <div className="font-inter text-xs tracking-widest text-white/50 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="font-inter text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: GOLD }}
            >
              What We Export
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-5">
              Our Premium Commodities
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12" style={{ backgroundColor: GOLD }} />
              <div
                className="w-2 h-2 rotate-45"
                style={{ backgroundColor: GOLD }}
              />
              <div className="h-px w-12" style={{ backgroundColor: GOLD }} />
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="products.list"
          >
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`products.item.${i + 1}`}
                className="group bg-[#0A0A0A] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{ border: "1px solid transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.68 0.13 72 / 0.5)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 8px 30px oklch(0.68 0.13 72 / 0.25)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="relative overflow-hidden h-52">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)",
                    }}
                  />
                  <span
                    className="absolute top-3 left-3 px-3 py-1 text-[10px] font-inter font-semibold tracking-widest"
                    style={{ backgroundColor: GOLD, color: BLACK }}
                  >
                    {product.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="font-inter text-sm text-white/50 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div
                      className="h-px flex-1"
                      style={{ backgroundColor: "oklch(0.68 0.13 72 / 0.3)" }}
                    />
                    <span
                      className="text-xs font-inter tracking-widest"
                      style={{ color: GOLD }}
                    >
                      VIEW DETAILS &#8594;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-24 px-6"
        style={{ backgroundColor: BLACK }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-inter text-xs tracking-[0.3em] uppercase mb-3 text-white/40">
              What We Offer
            </p>
            <h2
              className="font-playfair text-4xl md:text-5xl font-bold mb-5"
              style={{ color: GOLD }}
            >
              Our Services
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-white/20" />
              <div
                className="w-2 h-2 rotate-45"
                style={{ backgroundColor: GOLD }}
              />
              <div className="h-px w-12 bg-white/20" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="p-8 transition-all duration-300"
                style={{ border: "1px solid oklch(0.68 0.13 72 / 0.2)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.68 0.13 72 / 0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.68 0.13 72 / 0.2)";
                }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-6"
                  style={{
                    border: "1px solid oklch(0.68 0.13 72 / 0.45)",
                    color: GOLD,
                  }}
                >
                  <service.Icon className="w-5 h-5" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="font-inter text-sm text-white/50 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="font-playfair text-6xl font-bold mb-6 leading-none"
                style={{ color: GOLD }}
              >
                Est. 2009
              </div>
              <h2 className="font-playfair text-3xl font-bold text-[#0A0A0A] mb-5">
                A Legacy of Premium Quality
              </h2>
              <p className="font-inter text-[#0A0A0A]/70 leading-relaxed mb-8">
                AgroExport Pro is a premier agricultural commodities exporter
                connecting the world's finest harvests to global markets. We
                uphold the highest standards of quality, transparency, and
                reliability in every transaction. Our decade-long expertise and
                trusted partnerships ensure seamless trade across six
                continents.
              </p>
              <ul className="space-y-3">
                {[
                  "ISO 9001:2015 Certified",
                  "USDA Approved Exporter",
                  "Phytosanitary Compliance",
                  "24/7 Trade Support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-inter text-sm text-[#0A0A0A]/80"
                  >
                    <CheckCircle
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: GOLD }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-96 flex flex-col items-center justify-center gap-4"
              style={{
                backgroundColor: BLACK,
                border: "2px solid oklch(0.68 0.13 72)",
              }}
            >
              <span className="text-8xl">&#127806;</span>
              <p
                className="font-playfair text-lg font-semibold"
                style={{ color: GOLD }}
              >
                Farm to World
              </p>
              <p className="font-inter text-xs tracking-widest text-white/40">
                PREMIUM AGRICULTURAL EXPORTS
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section
        id="reach"
        className="py-24 px-6"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-inter text-xs tracking-[0.3em] uppercase mb-3 text-white/40">
              Worldwide Presence
            </p>
            <h2
              className="font-playfair text-4xl md:text-5xl font-bold mb-4"
              style={{ color: GOLD }}
            >
              Global Reach &amp; Distribution
            </h2>
            <p className="font-inter text-white/50 max-w-2xl mx-auto leading-relaxed">
              We export to 25+ countries across 6 continents. Our logistics
              network ensures timely delivery to every corner of the world.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-white/20" />
              <div
                className="w-2 h-2 rotate-45"
                style={{ backgroundColor: GOLD }}
              />
              <div className="h-px w-12 bg-white/20" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REGIONS.map((region, i) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 p-6 transition-colors duration-300"
                style={{ border: "1px solid oklch(0.68 0.13 72 / 0.18)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.68 0.13 72 / 0.55)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.68 0.13 72 / 0.18)";
                }}
              >
                <MapPin
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: GOLD }}
                />
                <div>
                  <h3 className="font-playfair font-semibold text-white mb-1">
                    {region.name}
                  </h3>
                  <p className="font-inter text-xs text-white/50 leading-relaxed">
                    {region.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-inter text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: GOLD }}
            >
              Start a Conversation
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-3">
              Get In Touch
            </h2>
            <p className="font-inter text-[#0A0A0A]/50">
              Fill in your details and our trade specialists will respond within
              24 hours.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="contact.success_state"
                className="text-center py-16 px-8"
                style={{
                  border: "1px solid oklch(0.68 0.13 72 / 0.5)",
                  backgroundColor: BLACK,
                }}
              >
                <CheckCircle
                  className="w-12 h-12 mx-auto mb-4"
                  style={{ color: GOLD }}
                />
                <h3 className="font-playfair text-2xl text-white mb-2">
                  Inquiry Received
                </h3>
                <p className="font-inter text-white/50 text-sm">
                  Our trade specialists will contact you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 border text-xs font-inter tracking-widest transition-all duration-200"
                  style={{ borderColor: GOLD, color: GOLD }}
                >
                  SEND ANOTHER
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                data-ocid="contact.modal"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-inter text-xs tracking-widest text-[#0A0A0A]/60 uppercase mb-2"
                    >
                      Full Name <span style={{ color: GOLD }}>*</span>
                    </label>
                    <Input
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="John Smith"
                      data-ocid="contact.input"
                      className="border-black/20 bg-white text-[#0A0A0A] placeholder:text-black/30 rounded-none font-inter"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-inter text-xs tracking-widest text-[#0A0A0A]/60 uppercase mb-2"
                    >
                      Email Address <span style={{ color: GOLD }}>*</span>
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="john@company.com"
                      data-ocid="contact.input"
                      className="border-black/20 bg-white text-[#0A0A0A] placeholder:text-black/30 rounded-none font-inter"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-inter text-xs tracking-widest text-[#0A0A0A]/60 uppercase mb-2"
                  >
                    Company Name
                  </label>
                  <Input
                    id="contact-company"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, company: e.target.value }))
                    }
                    placeholder="Acme Imports Ltd."
                    data-ocid="contact.input"
                    className="border-black/20 bg-white text-[#0A0A0A] placeholder:text-black/30 rounded-none font-inter"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-inter text-xs tracking-widest text-[#0A0A0A]/60 uppercase mb-2"
                  >
                    Message <span style={{ color: GOLD }}>*</span>
                  </label>
                  <Textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your import requirements..."
                    rows={5}
                    data-ocid="contact.textarea"
                    className="border-black/20 bg-white text-[#0A0A0A] placeholder:text-black/30 rounded-none font-inter resize-none"
                  />
                </div>

                {formError && (
                  <p
                    className="font-inter text-sm text-red-600"
                    data-ocid="contact.error_state"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  data-ocid="contact.submit_button"
                  className="w-full py-4 font-inter text-sm tracking-widest font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ backgroundColor: GOLD, color: BLACK }}
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {submitting ? "SUBMITTING..." : "SUBMIT INQUIRY"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: BLACK }}>
        <div className="h-px" style={{ backgroundColor: GOLD }} />
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">&#127806;</span>
                <span
                  className="font-playfair font-bold text-xl tracking-widest"
                  style={{ color: GOLD }}
                >
                  AGROEXPORT PRO
                </span>
              </div>
              <p className="font-inter text-sm text-white/50 leading-relaxed mb-6">
                Delivering the world's finest agricultural commodities with
                unmatched quality and reliability.
              </p>
              <div className="space-y-1 font-inter text-xs text-white/40">
                <p>info@agroexportpro.com</p>
                <p>+1 (800) 000-0000</p>
                <p>123 Trade Center, New York, USA</p>
              </div>
            </div>

            <div>
              <h4 className="font-playfair text-lg font-semibold text-white mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-ocid="nav.link"
                      className="font-inter text-sm text-white/50 transition-colors duration-200"
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = GOLD;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.5)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-playfair text-lg font-semibold text-white mb-6">
                Certified &amp; Trusted
              </h4>
              <div className="space-y-4">
                {[
                  { badge: "ISO", text: "ISO 9001:2015 Quality Management" },
                  { badge: "USDA", text: "USDA Approved Export Facility" },
                  { badge: "PHY", text: "Phytosanitary Compliance Standards" },
                ].map((cert) => (
                  <div key={cert.badge} className="flex items-center gap-3">
                    <span
                      className="px-2 py-1 text-[10px] font-bold font-inter"
                      style={{ backgroundColor: GOLD, color: BLACK }}
                    >
                      {cert.badge}
                    </span>
                    <span className="font-inter text-xs text-white/50">
                      {cert.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t py-6 px-6"
          style={{ borderColor: "oklch(0.68 0.13 72 / 0.15)" }}
        >
          <p className="font-inter text-xs text-white/30 text-center">
            &copy; {new Date().getFullYear()} AgroExport Pro. All rights
            reserved. &nbsp;&middot;&nbsp; Built with &#10084; using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white/60"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

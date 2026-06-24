import { useState, useMemo, useEffect } from "react";

const CATEGORIES = [
  { id: "all", label: "Todo", icon: "⚡" },
  { id: "cpu", label: "Procesadores", icon: "🔲" },
  { id: "ram", label: "Memoria RAM", icon: "🟦" },
  { id: "storage", label: "Almacenamiento", icon: "💾" },
  { id: "gpu", label: "Tarjetas Gráficas", icon: "🖥️" },
  { id: "motherboard", label: "Placas Base", icon: "🔌" },
  { id: "psu", label: "Fuentes de Poder", icon: "⚡" },
  { id: "cooling", label: "Refrigeración", icon: "❄️" },
];

const CONDITIONS = {
  A: { label: "Excelente", color: "#22c55e", bg: "#f0fdf4" },
  B: { label: "Bueno", color: "#3b82f6", bg: "#eff6ff" },
  C: { label: "Funcional", color: "#f59e0b", bg: "#fffbeb" },
  D: { label: "Para Piezas", color: "#ef4444", bg: "#fef2f2" },
};

const PRODUCTS = [
  {
    id: 1, category: "cpu", condition: "A",
    name: "Intel Core i7-10700K", brand: "Intel", model: "i7-10700K",
    price: 89.99, originalPrice: 299.99,
    seller: "TechRecycle MX", sellerType: "empresa", rating: 4.8, reviews: 124,
    stock: 12, warranty: "90 días",
    specs: { cores: "8C/16T", freq: "3.8GHz", socket: "LGA1200", tdp: "125W" },
    tags: ["servidor", "workstation"], co2Saved: 4.2,
    image: "🔲", description: "Procesador extraído de workstations corporativas Dell. Probado y certificado. Incluye pasta térmica.",
    lifespan: 85
  },
  {
    id: 2, category: "ram", condition: "A",
    name: "Kingston DDR4 16GB 3200MHz", brand: "Kingston", model: "KVR32N22D8/16",
    price: 34.50, originalPrice: 79.99,
    seller: "CompuParts SA", sellerType: "empresa", rating: 4.9, reviews: 89,
    stock: 28, warranty: "180 días",
    specs: { type: "DDR4", capacity: "16GB", speed: "3200MHz", latency: "CL22" },
    tags: ["gaming", "servidor"], co2Saved: 1.8,
    image: "🟦", description: "Módulos de RAM certificados, testeados con MemTest86. Procedentes de laptops HP EliteBook.",
    lifespan: 92
  },
  {
    id: 3, category: "storage", condition: "B",
    name: "Samsung 860 EVO 500GB SSD", brand: "Samsung", model: "MZ-76E500",
    price: 29.99, originalPrice: 89.99,
    seller: "Ing. Carlos Ruiz", sellerType: "tecnico", rating: 4.7, reviews: 56,
    stock: 5, warranty: "60 días",
    specs: { type: "SATA III", capacity: "500GB", read: "550MB/s", write: "520MB/s", health: "91%" },
    tags: ["laptops", "desktop"], co2Saved: 2.1,
    image: "💾", description: "SSD con 91% de vida útil según S.M.A.R.T. Borrado seguro certificado (DoD 5220.22-M).",
    lifespan: 91
  },
  {
    id: 4, category: "gpu", condition: "B",
    name: "NVIDIA Quadro P2200 5GB", brand: "NVIDIA", model: "Quadro P2200",
    price: 149.00, originalPrice: 499.00,
    seller: "TechRecycle MX", sellerType: "empresa", rating: 4.6, reviews: 34,
    stock: 3, warranty: "90 días",
    specs: { vram: "5GB GDDR5X", cuda: "1280 CUDA", tdp: "75W", output: "4x DP" },
    tags: ["workstation", "CAD"], co2Saved: 8.5,
    image: "🖥️", description: "GPU de estación de trabajo. Ideal para CAD, render y visualización. Extraída de HP Z4 G4.",
    lifespan: 78
  },
  {
    id: 5, category: "motherboard", condition: "A",
    name: "ASUS ProArt Z490-CREATOR", brand: "ASUS", model: "Z490-CREATOR",
    price: 119.00, originalPrice: 349.00,
    seller: "HardwareCircle", sellerType: "empresa", rating: 4.5, reviews: 21,
    stock: 2, warranty: "120 días",
    specs: { socket: "LGA1200", form: "ATX", ram: "DDR4 x4", pcie: "PCIe 3.0 x16" },
    tags: ["workstation", "servidor"], co2Saved: 6.3,
    image: "🔌", description: "Placa de alta gama con todas las ranuras funcionales. Procedente de servidor corporativo.",
    lifespan: 88
  },
  {
    id: 6, category: "cpu", condition: "B",
    name: "AMD EPYC 7302P 16-Core", brand: "AMD", model: "EPYC 7302P",
    price: 189.00, originalPrice: 899.00,
    seller: "ServerParts LAT", sellerType: "empresa", rating: 4.9, reviews: 17,
    stock: 4, warranty: "180 días",
    specs: { cores: "16C/32T", freq: "3.0GHz", socket: "SP3", tdp: "155W" },
    tags: ["servidor", "datacenter"], co2Saved: 12.4,
    image: "🔲", description: "CPU de servidor con excelente rendimiento para virtualización y procesamiento paralelo.",
    lifespan: 80
  },
  {
    id: 7, category: "storage", condition: "A",
    name: "WD Gold 4TB HDD Enterprise", brand: "WD", model: "WD4003FRYZ",
    price: 54.00, originalPrice: 159.00,
    seller: "DataRecovery Pro", sellerType: "tecnico", rating: 4.4, reviews: 44,
    stock: 9, warranty: "90 días",
    specs: { type: "SATA III", capacity: "4TB", rpm: "7200RPM", cache: "256MB", health: "97%" },
    tags: ["servidor", "NAS"], co2Saved: 3.7,
    image: "💾", description: "Disco enterprise con 97% de salud. Borrado seguro certificado. Apto para NAS y servidores.",
    lifespan: 97
  },
  {
    id: 8, category: "ram", condition: "C",
    name: "Micron ECC DDR4 32GB", brand: "Micron", model: "MTA36ASF4G72PZ",
    price: 44.00, originalPrice: 149.00,
    seller: "Ing. María Torres", sellerType: "tecnico", rating: 4.3, reviews: 12,
    stock: 6, warranty: "30 días",
    specs: { type: "DDR4 ECC", capacity: "32GB", speed: "2666MHz", ecc: "Sí" },
    tags: ["servidor"], co2Saved: 3.2,
    image: "🟦", description: "RAM ECC para servidores. Módulo con pequeña marca física pero funcionalmente perfecta.",
    lifespan: 95
  },
  {
    id: 9, category: "psu", condition: "A",
    name: "Corsair RM850x 850W 80+ Gold", brand: "Corsair", model: "RM850x",
    price: 59.99, originalPrice: 139.99,
    seller: "CompuParts SA", sellerType: "empresa", rating: 4.7, reviews: 38,
    stock: 7, warranty: "90 días",
    specs: { power: "850W", cert: "80+ Gold", modular: "Totalmente modular", pfc: "Activo" },
    tags: ["desktop", "workstation"], co2Saved: 5.1,
    image: "⚡", description: "Fuente premium con todos los cables. Sin ruidos ni fallos. Procedente de equipos de edición.",
    lifespan: 87
  },
  {
    id: 10, category: "cooling", condition: "B",
    name: "Noctua NH-D15 CPU Cooler", brand: "Noctua", model: "NH-D15",
    price: 39.00, originalPrice: 99.99,
    seller: "TechRecycle MX", sellerType: "empresa", rating: 4.8, reviews: 29,
    stock: 11, warranty: "60 días",
    specs: { type: "Aire", fans: "2x 140mm", noise: "24.6 dBA", height: "165mm" },
    tags: ["desktop", "workstation"], co2Saved: 0.8,
    image: "❄️", description: "Disipador de alta gama, limpias y funcionales. Incluye pasta térmica Noctua NT-H1.",
    lifespan: 93
  },
];

const LifespanBar = ({ value }) => {
  const color = value > 85 ? "#22c55e" : value > 65 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748b", marginBottom: 3 }}>
        <span>Vida útil estimada</span>
        <span style={{ fontWeight: 700, color }}>{value}%</span>
      </div>
      <div style={{ background: "#e2e8f0", borderRadius: 99, height: 6 }}>
        <div style={{ width: `${value}%`, background: color, height: "100%", borderRadius: 99, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
};

const CO2Badge = ({ value }) => (
  <div style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    background: "#f0fdf4", border: "1px solid #bbf7d0",
    borderRadius: 99, padding: "2px 8px", fontSize: 11, color: "#16a34a"
  }}>
    🌱 <span>{value} kg CO₂ ahorrado</span>
  </div>
);

const Stars = ({ rating }) => {
  return (
    <span style={{ color: "#f59e0b", fontSize: 12 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [conditionFilter, setConditionFilter] = useState([]);
  const [sellerFilter, setSellerFilter] = useState("all");
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("marketplace");
  const [notification, setNotification] = useState(null);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [customProducts, setCustomProducts] = useState([]);

  // Formulario de nuevo producto
  const emptyForm = {
    name: "", brand: "", model: "", category: "cpu", condition: "A",
    price: "", originalPrice: "", stock: "1", warranty: "90 días",
    seller: "Mi Tienda", sellerType: "tecnico", description: "",
    imageUrl: "", lifespan: "90", co2Saved: "2.0"
  };
  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // URL del backend: en local usa localhost, en producción usa la variable de entorno de Vite
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  // Convierte snake_case del backend (Postgres) a camelCase que usa el frontend
  const normalizeProduct = (p) => ({
    id: p.id,
    category: p.category,
    condition: p.condition,
    name: p.name,
    brand: p.brand,
    model: p.model,
    price: parseFloat(p.price),
    originalPrice: parseFloat(p.original_price ?? p.originalPrice),
    seller: p.seller,
    sellerType: p.seller_type ?? p.sellerType,
    rating: parseFloat(p.rating),
    reviews: p.reviews,
    stock: p.stock,
    warranty: p.warranty,
    specs: p.specs || {},
    tags: p.tags || [],
    co2Saved: parseFloat(p.co2_saved ?? p.co2Saved),
    image: p.image,
    imageUrl: p.image_url ?? p.imageUrl,
    description: p.description,
    lifespan: p.lifespan,
  });

  // Cargar productos desde el backend al iniciar
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        if (!res.ok) throw new Error("Error al cargar productos");
        const data = await res.json();
        setCustomProducts(data.map(normalizeProduct));
      } catch (e) {
        console.error("No se pudo conectar con el backend:", e);
        showNotif("No se pudo conectar con el servidor", "error");
      } finally {
        setLoadingProducts(false);
      }
    })();
  }, []);

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 2500);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotif("La imagen es muy pesada (máx 2MB)", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target.result);
      setForm(f => ({ ...f, imageUrl: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const submitNewProduct = async () => {
    if (!form.name || !form.price || !form.originalPrice) {
      showNotif("Completa al menos nombre y precios", "error");
      return;
    }
    const payload = {
      category: form.category,
      condition: form.condition,
      name: form.name,
      brand: form.brand || "Genérico",
      model: form.model || "—",
      price: parseFloat(form.price),
      originalPrice: parseFloat(form.originalPrice) || parseFloat(form.price),
      seller: form.seller || "Mi Tienda",
      sellerType: form.sellerType,
      stock: parseInt(form.stock) || 1,
      warranty: form.warranty,
      specs: { info: "Publicado por el usuario" },
      tags: [],
      co2Saved: parseFloat(form.co2Saved) || 2.0,
      image: CATEGORIES.find(c => c.id === form.category)?.icon || "⚡",
      imageUrl: form.imageUrl || null,
      description: form.description || "Componente publicado por el vendedor.",
      lifespan: parseInt(form.lifespan) || 90,
    };

    try {
      const res = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Error al publicar");
      const created = await res.json();
      setCustomProducts(prev => [...prev, normalizeProduct(created)]);
      setForm(emptyForm);
      setImagePreview(null);
      showNotif("¡Componente publicado en el marketplace!");
      setActiveTab("marketplace");
    } catch (e) {
      console.error(e);
      showNotif("No se pudo publicar el componente", "error");
    }
  };

  const deleteCustomProduct = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al eliminar");
      setCustomProducts(prev => prev.filter(p => p.id !== id));
      showNotif("Componente eliminado");
    } catch (e) {
      console.error(e);
      showNotif("No se pudo eliminar el componente", "error");
    }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showNotif(`${product.name} añadido al carrito`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const totalCO2 = cart.reduce((s, i) => s + i.co2Saved * i.qty, 0);

  const allProducts = useMemo(() => [...PRODUCTS, ...customProducts], [customProducts]);

  const filtered = useMemo(() => {
    let list = allProducts;
    if (activeCategory !== "all") list = list.filter(p => p.category === activeCategory);
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
    if (conditionFilter.length > 0) list = list.filter(p => conditionFilter.includes(p.condition));
    if (sellerFilter !== "all") list = list.filter(p => p.sellerType === sellerFilter);
    if (minPrice) list = list.filter(p => p.price >= parseFloat(minPrice));
    if (maxPrice) list = list.filter(p => p.price <= parseFloat(maxPrice));
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "eco") list = [...list].sort((a, b) => b.co2Saved - a.co2Saved);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "lifespan") list = [...list].sort((a, b) => b.lifespan - a.lifespan);
    return list;
  }, [allProducts, activeCategory, search, sortBy, conditionFilter, sellerFilter, minPrice, maxPrice]);

  const totalSavedCO2 = allProducts.reduce((s, p) => s + p.co2Saved, 0);

  const styles = {
    app: { fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#f8fafc", minHeight: "100vh", color: "#0f172a" },
    header: {
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      padding: "0 24px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 4px 24px rgba(0,0,0,0.3)"
    },
    logo: { display: "flex", alignItems: "center", gap: 10 },
    logoIcon: {
      width: 36, height: 36, borderRadius: 8,
      background: "linear-gradient(135deg, #22c55e, #16a34a)",
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
    },
    logoText: { color: "#fff", fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px" },
    logoSub: { color: "#94a3b8", fontSize: 11, fontWeight: 500 },
    nav: { display: "flex", gap: 4 },
    navBtn: (active) => ({
      background: active ? "rgba(34,197,94,0.15)" : "transparent",
      color: active ? "#22c55e" : "#94a3b8",
      border: active ? "1px solid rgba(34,197,94,0.3)" : "1px solid transparent",
      padding: "6px 14px", borderRadius: 8, cursor: "pointer",
      fontWeight: 600, fontSize: 13, transition: "all 0.2s"
    }),
    cartBtn: {
      background: "linear-gradient(135deg, #22c55e, #16a34a)",
      color: "#fff", border: "none", borderRadius: 10,
      padding: "8px 16px", cursor: "pointer", fontWeight: 700,
      display: "flex", alignItems: "center", gap: 8, fontSize: 14
    },
    body: { display: "flex", maxWidth: 1400, margin: "0 auto", padding: "24px 16px", gap: 20 },
    sidebar: { width: 240, flexShrink: 0 },
    main: { flex: 1, minWidth: 0 },
    card: {
      background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0",
      padding: 16, marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
    },
    sectionTitle: { fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 },
    catBtn: (active) => ({
      display: "flex", alignItems: "center", gap: 8, width: "100%",
      padding: "8px 12px", borderRadius: 10, border: "none", cursor: "pointer",
      background: active ? "#f0fdf4" : "transparent",
      color: active ? "#16a34a" : "#374151", fontWeight: active ? 700 : 500,
      fontSize: 13, transition: "all 0.15s", marginBottom: 2,
      borderLeft: active ? "3px solid #22c55e" : "3px solid transparent"
    }),
    productGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 },
    productCard: {
      background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0",
      overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
    },
    productImage: {
      background: "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
      height: 120, display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: 48, position: "relative"
    },
    condBadge: (cond) => ({
      position: "absolute", top: 10, right: 10,
      background: CONDITIONS[cond].bg, color: CONDITIONS[cond].color,
      border: `1px solid ${CONDITIONS[cond].color}40`,
      padding: "2px 8px", borderRadius: 99, fontSize: 11, fontWeight: 700
    }),
    productBody: { padding: 14 },
    productName: { fontWeight: 700, fontSize: 14, marginBottom: 4, lineHeight: 1.3 },
    sellerRow: { display: "flex", alignItems: "center", gap: 6, marginBottom: 8 },
    sellerType: (type) => ({
      fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
      background: type === "empresa" ? "#eff6ff" : "#fdf4ff",
      color: type === "empresa" ? "#3b82f6" : "#9333ea"
    }),
    priceRow: { display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 },
    price: { fontSize: 20, fontWeight: 800, color: "#0f172a" },
    originalPrice: { fontSize: 13, color: "#94a3b8", textDecoration: "line-through" },
    discount: { fontSize: 12, fontWeight: 700, color: "#22c55e", background: "#f0fdf4", padding: "1px 6px", borderRadius: 4 },
    addBtn: {
      width: "100%", background: "linear-gradient(135deg, #0f172a, #1e293b)",
      color: "#fff", border: "none", borderRadius: 10, padding: "10px 0",
      fontWeight: 700, cursor: "pointer", fontSize: 13, transition: "opacity 0.2s"
    },
    searchBar: {
      background: "#fff", border: "2px solid #e2e8f0", borderRadius: 12,
      padding: "10px 16px", fontSize: 14, width: "100%", outline: "none",
      fontFamily: "inherit", color: "#0f172a"
    },
    select: {
      background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10,
      padding: "8px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit"
    },
    checkLabel: { display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, marginBottom: 6 },
    modal: {
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    },
    modalBox: {
      background: "#fff", borderRadius: 20, maxWidth: 640, width: "100%",
      maxHeight: "90vh", overflow: "auto", boxShadow: "0 25px 60px rgba(0,0,0,0.3)"
    },
    notif: (type) => ({
      position: "fixed", bottom: 24, right: 24, zIndex: 300,
      background: type === "success" ? "#0f172a" : "#ef4444",
      color: "#fff", padding: "12px 20px", borderRadius: 12,
      fontWeight: 600, fontSize: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      borderLeft: `4px solid ${type === "success" ? "#22c55e" : "#fca5a5"}`
    })
  };

  const disc = (p) => Math.round((1 - p.price / p.originalPrice) * 100);

  return (
    <div style={styles.app}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>♻️</div>
          <div>
            <div style={styles.logoText}>EcoCircuit</div>
            <div style={styles.logoSub}>Marketplace de Economía Circular</div>
          </div>
        </div>
        <nav style={styles.nav}>
          {[
            { id: "marketplace", label: "🛒 Marketplace" },
            { id: "scanner", label: "🔍 Scanner" },
            { id: "dashboard", label: "📊 Dashboard" },
            { id: "vender", label: customProducts.length > 0 ? `📦 Vender (${customProducts.length})` : "📦 Vender" },
          ].map(t => (
            <button key={t.id} style={styles.navBtn(activeTab === t.id)} onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <button style={styles.cartBtn} onClick={() => setCartOpen(true)}>
          🛒 Carrito {cartCount > 0 && (
            <span style={{ background: "#22c55e", borderRadius: 99, minWidth: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>
              {cartCount}
            </span>
          )}
          <span>${cartTotal.toFixed(2)}</span>
        </button>
      </header>

      {/* NOTIFICATION */}
      {notification && (
        <div style={styles.notif(notification.type)}>
          {notification.type === "success" ? "✅" : "❌"} {notification.msg}
        </div>
      )}

      {/* MARKETPLACE TAB */}
      {activeTab === "marketplace" && (
        <>
          {/* HERO BANNER */}
          <div style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f4c3a 100%)",
            padding: "32px 24px", textAlign: "center"
          }}>
            <div style={{ maxWidth: 700, margin: "0 auto" }}>
              <div style={{ color: "#22c55e", fontSize: 12, fontWeight: 700, letterSpacing: 3, marginBottom: 8 }}>
                ♻️ ECONOMÍA CIRCULAR TI
              </div>
              <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 800, margin: "0 0 8px", lineHeight: 1.2 }}>
                Componentes certificados,<br />
                <span style={{ color: "#22c55e" }}>segundo ciclo de vida.</span>
              </h1>
              <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 16 }}>
                Procesadores, RAM, almacenamiento y más — extraídos de terminales corporativos,
                probados y listos para continuar en producción.
              </p>
              <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
                {[
                  { val: `${totalSavedCO2.toFixed(0)}kg`, label: "CO₂ potencial ahorrado" },
                  { val: PRODUCTS.length, label: "Componentes disponibles" },
                  { val: "87%", label: "Vida útil promedio" },
                  { val: "72h", label: "Envío empresarial" },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ color: "#22c55e", fontWeight: 800, fontSize: 22 }}>{s.val}</div>
                    <div style={{ color: "#64748b", fontSize: 11 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.body}>
            {/* SIDEBAR */}
            <aside style={styles.sidebar}>
              {/* CATEGORÍAS */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Categorías</div>
                {CATEGORIES.map(c => (
                  <button key={c.id} style={styles.catBtn(activeCategory === c.id)} onClick={() => setActiveCategory(c.id)}>
                    <span>{c.icon}</span>
                    <span>{c.label}</span>
                    <span style={{ marginLeft: "auto", fontSize: 11, color: "#94a3b8" }}>
                      {c.id === "all" ? allProducts.length : allProducts.filter(p => p.category === c.id).length}
                    </span>
                  </button>
                ))}
              </div>

              {/* CONDICIÓN */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Condición</div>
                {Object.entries(CONDITIONS).map(([k, v]) => (
                  <label key={k} style={styles.checkLabel}>
                    <input type="checkbox" checked={conditionFilter.includes(k)}
                      onChange={() => setConditionFilter(prev =>
                        prev.includes(k) ? prev.filter(c => c !== k) : [...prev, k]
                      )} />
                    <span style={{ color: v.color, fontWeight: 700 }}>{k}</span>
                    <span style={{ color: "#374151" }}>{v.label}</span>
                  </label>
                ))}
              </div>

              {/* VENDEDOR */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Tipo de Vendedor</div>
                {[
                  { val: "all", label: "Todos" },
                  { val: "empresa", label: "🏢 Empresa TI" },
                  { val: "tecnico", label: "🔧 Técnico" },
                ].map(o => (
                  <label key={o.val} style={{ ...styles.checkLabel, marginBottom: 8 }}>
                    <input type="radio" name="seller" checked={sellerFilter === o.val}
                      onChange={() => setSellerFilter(o.val)} />
                    {o.label}
                  </label>
                ))}
              </div>

              {/* PRECIO */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Rango de Precio ($)</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input placeholder="Mín" type="number" value={minPrice}
                    onChange={e => setMinPrice(e.target.value)}
                    style={{ ...styles.searchBar, padding: "6px 10px", width: "50%" }} />
                  <input placeholder="Máx" type="number" value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                    style={{ ...styles.searchBar, padding: "6px 10px", width: "50%" }} />
                </div>
              </div>

              {/* ECO IMPACT */}
              <div style={{ ...styles.card, background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", border: "1px solid #bbf7d0" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
                  🌱 Tu Impacto Potencial
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#15803d" }}>{totalCO2.toFixed(1)} kg</div>
                <div style={{ fontSize: 12, color: "#16a34a" }}>CO₂ que ahorrarás con tu carrito actual</div>
                {totalCO2 > 0 && (
                  <div style={{ marginTop: 8, fontSize: 11, color: "#166534" }}>
                    = 🌳 {(totalCO2 / 21).toFixed(1)} árboles plantados
                  </div>
                )}
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main style={styles.main}>
              {/* SEARCH + SORT */}
              <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
                <div style={{ flex: 1, position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}>🔍</span>
                  <input
                    style={{ ...styles.searchBar, paddingLeft: 40 }}
                    placeholder="Buscar por nombre, marca, modelo..."
                    value={search} onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <select style={styles.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  <option value="relevance">Relevancia</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                  <option value="rating">Mejor valorados</option>
                  <option value="eco">Mayor ahorro CO₂</option>
                  <option value="lifespan">Mayor vida útil</option>
                </select>
              </div>

              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 12 }}>
                <span style={{ fontWeight: 700, color: "#0f172a" }}>{filtered.length}</span> componentes encontrados
              </div>

              {/* GRID */}
              <div style={styles.productGrid}>
                {filtered.map(p => (
                  <div key={p.id} style={styles.productCard}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)"; }}
                    onClick={() => setSelectedProduct(p)}>
                    <div style={styles.productImage}>
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt={p.name}
                          style={{ width: "100%", height: "100%", objectFit: "contain", padding: 10 }}
                          onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                      ) : null}
                      <span style={{ display: p.imageUrl ? "none" : "flex" }}>{p.image}</span>
                      <div style={styles.condBadge(p.condition)}>{CONDITIONS[p.condition].label}</div>
                      {disc(p) > 0 && (
                        <div style={{ position: "absolute", top: 10, left: 10, background: "#0f172a", color: "#22c55e", padding: "2px 7px", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>
                          -{disc(p)}%
                        </div>
                      )}
                    </div>
                    <div style={styles.productBody}>
                      <div style={styles.productName}>{p.name}</div>
                      <div style={styles.sellerRow}>
                        <span style={{ fontSize: 12, color: "#64748b" }}>🏪 {p.seller}</span>
                        <span style={styles.sellerType(p.sellerType)}>
                          {p.sellerType === "empresa" ? "Empresa" : "Técnico"}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                        <Stars rating={p.rating} />
                        <span style={{ fontSize: 11, color: "#64748b" }}>{p.rating} ({p.reviews})</span>
                      </div>
                      <LifespanBar value={p.lifespan} />
                      <div style={styles.priceRow}>
                        <span style={styles.price}>${p.price.toFixed(2)}</span>
                        <span style={styles.originalPrice}>${p.originalPrice.toFixed(2)}</span>
                        <span style={styles.discount}>-{disc(p)}%</span>
                      </div>
                      <CO2Badge value={p.co2Saved} />
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        <button style={styles.addBtn} onClick={e => { e.stopPropagation(); addToCart(p); }}>
                          🛒 Añadir al Carrito
                        </button>
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 6, textAlign: "center" }}>
                        {p.stock} en stock · Garantía {p.warranty}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8" }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#374151" }}>Sin resultados</div>
                  <div style={{ fontSize: 13 }}>Prueba con otros filtros o términos de búsqueda</div>
                </div>
              )}
            </main>
          </div>
        </>
      )}

      {/* SCANNER TAB */}
      {activeTab === "scanner" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
          <div style={{ ...styles.card, background: "linear-gradient(135deg, #0f172a, #1e293b)", color: "#fff", textAlign: "center", padding: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🖥️🔍</div>
            <h2 style={{ margin: "0 0 8px", fontSize: 24, fontWeight: 800 }}>Hardware Scanner</h2>
            <p style={{ color: "#94a3b8", marginBottom: 20 }}>
              Módulo de expansión para leer datos de terminales informáticos,<br />
              incluso equipos sin sistema operativo funcional.
            </p>
            <div style={{ display: "inline-block", background: "#22c55e", color: "#0f172a", padding: "6px 16px", borderRadius: 99, fontSize: 12, fontWeight: 700, marginBottom: 30 }}>
              🔧 EN DESARROLLO — Fase 2
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 20 }}>
            {[
              {
                icon: "💾", title: "Análisis S.M.A.R.T.", status: "Planificado",
                desc: "Lee el estado real de HDDs y SSDs vía USB/SATA. Detecta sectores defectuosos, horas de uso y vida restante.",
                tech: "Python + smartmontools"
              },
              {
                icon: "🧠", title: "Inventario de Hardware", status: "Planificado",
                desc: "Extrae CPU, RAM, placa base, GPU y seriales mediante lectura de DMI/BIOS sin necesidad de arrancar el OS.",
                tech: "dmidecode + lspci"
              },
              {
                icon: "📤", title: "Publicación Automática", status: "Planificado",
                desc: "Con un click, los datos escaneados se convierten en listados en el marketplace con precio sugerido por IA.",
                tech: "REST API + ML model"
              },
              {
                icon: "🔐", title: "Borrado Seguro", status: "Planificado",
                desc: "Certificación de borrado DoD 5220.22-M o NIST 800-88 para garantizar privacidad de datos corporativos.",
                tech: "nwipe + certificado PDF"
              },
            ].map(f => (
              <div key={f.title} style={{ ...styles.card, borderTop: "3px solid #22c55e" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{f.icon}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{f.title}</div>
                  <span style={{ background: "#fef9c3", color: "#854d0e", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>{f.status}</span>
                </div>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5, marginBottom: 10 }}>{f.desc}</p>
                <div style={{ fontSize: 11, color: "#22c55e", fontFamily: "monospace", background: "#f0fdf4", padding: "4px 8px", borderRadius: 6 }}>
                  {f.tech}
                </div>
              </div>
            ))}
          </div>

          <div style={{ ...styles.card, marginTop: 20, background: "#f8fafc" }}>
            <div style={styles.sectionTitle}>🗺️ Roadmap de Desarrollo</div>
            {[
              { fase: "Fase 1", titulo: "Marketplace MVP", status: "✅ Activo", color: "#22c55e", desc: "Catálogo, carrito, perfiles de vendedor, filtros avanzados" },
              { fase: "Fase 2", titulo: "Scanner Desktop App", status: "🔧 Q2 2025", color: "#f59e0b", desc: "App Electron/Python para leer hardware. Integración USB, SATA, PCIe" },
              { fase: "Fase 3", titulo: "IA de Valoración", status: "📋 Q3 2025", color: "#3b82f6", desc: "Modelo ML para estimar precio justo y vida útil restante de componentes" },
              { fase: "Fase 4", titulo: "API Empresarial", status: "📋 Q4 2025", color: "#9333ea", desc: "API B2B para integrar con sistemas de gestión de activos corporativos (ITSM)" },
            ].map(r => (
              <div key={r.fase} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, borderRadius: 99, background: r.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 11, flexShrink: 0 }}>
                  {r.fase.split(" ")[1]}
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontWeight: 700 }}>{r.titulo}</span>
                    <span style={{ fontSize: 11, color: "#64748b" }}>{r.status}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DASHBOARD TAB */}
      {activeTab === "dashboard" && (
        <div style={{ maxWidth: 1100, margin: "32px auto", padding: "0 16px" }}>
          <h2 style={{ fontWeight: 800, marginBottom: 20 }}>📊 Panel de Métricas — EcoCircuit</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
            {[
              { label: "Componentes activos", val: allProducts.length, icon: "📦", color: "#3b82f6" },
              { label: "Vendedores", val: [...new Set(allProducts.map(p => p.seller))].length, icon: "🏪", color: "#9333ea" },
              { label: "CO₂ potencial ahorrado", val: `${totalSavedCO2.toFixed(0)} kg`, icon: "🌱", color: "#22c55e" },
              { label: "Ahorro promedio", val: `${Math.round(allProducts.reduce((s, p) => s + disc(p), 0) / allProducts.length)}%`, icon: "💰", color: "#f59e0b" },
            ].map(m => (
              <div key={m.label} style={{ ...styles.card, textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{m.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.val}</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={styles.card}>
              <div style={styles.sectionTitle}>Componentes por Condición</div>
              {Object.entries(CONDITIONS).map(([k, v]) => {
                const count = allProducts.filter(p => p.condition === k).length;
                const pct = Math.round(count / allProducts.length * 100);
                return (
                  <div key={k} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                      <span><b style={{ color: v.color }}>{k}</b> — {v.label}</span>
                      <span style={{ color: "#64748b" }}>{count} ({pct}%)</span>
                    </div>
                    <div style={{ background: "#e2e8f0", borderRadius: 99, height: 8 }}>
                      <div style={{ width: `${pct}%`, background: v.color, height: "100%", borderRadius: 99 }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={styles.card}>
              <div style={styles.sectionTitle}>Distribución por Categoría</div>
              {CATEGORIES.filter(c => c.id !== "all").map(c => {
                const count = allProducts.filter(p => p.category === c.id).length;
                const pct = Math.round(count / allProducts.length * 100);
                return count > 0 ? (
                  <div key={c.id} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                      <span>{c.icon} {c.label}</span>
                      <span style={{ color: "#64748b" }}>{count}</span>
                    </div>
                    <div style={{ background: "#e2e8f0", borderRadius: 99, height: 8 }}>
                      <div style={{ width: `${pct}%`, background: "#3b82f6", height: "100%", borderRadius: 99 }} />
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </div>
      )}

      {/* VENDER TAB */}
      {activeTab === "vender" && (
        <div style={{ maxWidth: 700, margin: "40px auto", padding: "0 16px" }}>
          <div style={{ ...styles.card, background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", border: "1px solid #bbf7d0", marginBottom: 20 }}>
            <h2 style={{ margin: "0 0 6px", color: "#15803d" }}>📦 Publicar Componentes</h2>
            <p style={{ color: "#16a34a", fontSize: 13, margin: 0 }}>
              Vende componentes recuperados de forma segura. Se publican al instante en el marketplace.
            </p>
          </div>

          {/* IMAGEN */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>Foto del componente</div>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{
                width: 90, height: 90, borderRadius: 12, background: "#f1f5f9",
                border: "2px dashed #cbd5e1", display: "flex", alignItems: "center",
                justifyContent: "center", overflow: "hidden", flexShrink: 0
              }}>
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <span style={{ fontSize: 28, opacity: 0.4 }}>📷</span>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <input type="file" accept="image/*" onChange={handleImageUpload} id="img-upload"
                  style={{ display: "none" }} />
                <label htmlFor="img-upload" style={{
                  display: "inline-block", background: "#0f172a", color: "#fff",
                  padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700
                }}>
                  Subir imagen
                </label>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 6 }}>JPG o PNG, máx 2MB. Si no subes nada, se usará un ícono.</div>
              </div>
            </div>
          </div>

          {/* DATOS BÁSICOS */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Nombre del componente *</div>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Ej: Intel Core i7-10700K"
              style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Marca</div>
              <input value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))}
                placeholder="Intel, AMD, Samsung..."
                style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Modelo</div>
              <input value={form.model} onChange={e => setForm(f => ({ ...f, model: e.target.value }))}
                placeholder="Ej: i7-10700K"
                style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
          </div>

          {/* CATEGORÍA */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>Categoría</div>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{ ...styles.select, width: "100%" }}>
              {CATEGORIES.filter(c => c.id !== "all").map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
              ))}
            </select>
          </div>

          {/* PRECIOS */}
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Precio de venta ($) *</div>
              <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                placeholder="0.00" style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Precio original ($) *</div>
              <input type="number" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))}
                placeholder="0.00" style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Stock disponible</div>
              <input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))}
                style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Vida útil estimada (%)</div>
              <input type="number" min="0" max="100" value={form.lifespan} onChange={e => setForm(f => ({ ...f, lifespan: e.target.value }))}
                style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
          </div>

          {/* CONDICIÓN */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Condición</div>
            <div style={{ display: "flex", gap: 8 }}>
              {Object.entries(CONDITIONS).map(([k, v]) => (
                <button key={k} onClick={() => setForm(f => ({ ...f, condition: k }))}
                  style={{
                    flex: 1, padding: "8px 4px", borderRadius: 8,
                    border: `2px solid ${v.color}`,
                    background: form.condition === k ? v.color : v.bg,
                    color: form.condition === k ? "#fff" : v.color,
                    fontWeight: 700, cursor: "pointer", fontSize: 12, transition: "all 0.15s"
                  }}>
                  {k} — {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* VENDEDOR */}
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Nombre de tu tienda</div>
              <input value={form.seller} onChange={e => setForm(f => ({ ...f, seller: e.target.value }))}
                style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ ...styles.card, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Tipo de vendedor</div>
              <select value={form.sellerType} onChange={e => setForm(f => ({ ...f, sellerType: e.target.value }))}
                style={{ ...styles.select, width: "100%" }}>
                <option value="tecnico">🔧 Técnico independiente</option>
                <option value="empresa">🏢 Empresa TI</option>
              </select>
            </div>
          </div>

          {/* DESCRIPCIÓN */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6 }}>Descripción</div>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Estado, procedencia, pruebas realizadas..."
              rows={3}
              style={{ ...styles.searchBar, width: "100%", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit" }} />
          </div>

          <button style={{ ...styles.addBtn, padding: "14px 0", fontSize: 15, marginTop: 8 }}
            onClick={submitNewProduct}>
            🚀 Publicar Componente
          </button>
          <p style={{ textAlign: "center", fontSize: 11, color: "#94a3b8", marginTop: 10 }}>
            Al publicar aceptas nuestros términos de economía circular y política de borrado seguro.
          </p>

          {/* MIS PUBLICACIONES */}
          {customProducts.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <div style={styles.sectionTitle}>Mis publicaciones ({customProducts.length})</div>
              {customProducts.map(p => (
                <div key={p.id} style={{ ...styles.card, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 50, height: 50, borderRadius: 8, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : <span style={{ fontSize: 22 }}>{p.image}</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>${p.price.toFixed(2)} · {p.stock} en stock</div>
                  </div>
                  <button onClick={() => deleteCustomProduct(p.id)}
                    style={{ background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div style={styles.modal} onClick={() => setSelectedProduct(null)}>
          <div style={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)", padding: 24, borderRadius: "20px 20px 0 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                {selectedProduct.imageUrl ? (
                  <img src={selectedProduct.imageUrl} alt={selectedProduct.name}
                    style={{ width: 80, height: 80, objectFit: "contain", background: "#fff", borderRadius: 12, padding: 8 }}
                    onError={e => { e.target.style.display = "none"; }} />
                ) : (
                  <div style={{ fontSize: 48 }}>{selectedProduct.image}</div>
                )}
                <h2 style={{ color: "#fff", margin: "8px 0 4px", fontSize: 18 }}>{selectedProduct.name}</h2>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Stars rating={selectedProduct.rating} />
                  <span style={{ color: "#94a3b8", fontSize: 12 }}>{selectedProduct.rating} · {selectedProduct.reviews} reseñas</span>
                </div>
              </div>
              <button onClick={() => setSelectedProduct(null)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
                <div style={{ background: CONDITIONS[selectedProduct.condition].bg, color: CONDITIONS[selectedProduct.condition].color, border: `1px solid ${CONDITIONS[selectedProduct.condition].color}40`, padding: "4px 12px", borderRadius: 99, fontWeight: 700, fontSize: 12 }}>
                  Condición {selectedProduct.condition}: {CONDITIONS[selectedProduct.condition].label}
                </div>
                <CO2Badge value={selectedProduct.co2Saved} />
              </div>
              <p style={{ color: "#374151", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{selectedProduct.description}</p>
              <LifespanBar value={selectedProduct.lifespan} />
              <div style={{ marginTop: 16, marginBottom: 16 }}>
                <div style={styles.sectionTitle}>Especificaciones Técnicas</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {Object.entries(selectedProduct.specs).map(([k, v]) => (
                    <div key={k} style={{ background: "#f8fafc", borderRadius: 8, padding: "8px 12px" }}>
                      <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>{k}</div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>${selectedProduct.price.toFixed(2)}</div>
                  <div style={{ fontSize: 13, color: "#94a3b8", textDecoration: "line-through" }}>${selectedProduct.originalPrice.toFixed(2)}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Vendedor: <b>{selectedProduct.seller}</b></div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Stock: <b>{selectedProduct.stock} unidades</b></div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Garantía: <b>{selectedProduct.warranty}</b></div>
                </div>
              </div>
              <button style={{ ...styles.addBtn, padding: "14px 0", fontSize: 15 }}
                onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                🛒 Añadir al Carrito — ${selectedProduct.price.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART MODAL */}
      {cartOpen && (
        <div style={styles.modal} onClick={() => setCartOpen(false)}>
          <div style={{ ...styles.modalBox, maxWidth: 500 }} onClick={e => e.stopPropagation()}>
            <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)", padding: 20, borderRadius: "20px 20px 0 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ color: "#fff", margin: 0, fontSize: 18 }}>🛒 Mi Carrito</h2>
              <button onClick={() => setCartOpen(false)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ padding: 20 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "#94a3b8" }}>
                  <div style={{ fontSize: 40, marginBottom: 8 }}>🛒</div>
                  <div>Tu carrito está vacío</div>
                </div>
              ) : (
                <>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid #f1f5f9", alignItems: "center" }}>
                      <span style={{ fontSize: 28 }}>{item.image}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>x{item.qty} · ${item.price.toFixed(2)} c/u</div>
                      </div>
                      <div style={{ fontWeight: 800 }}>${(item.price * item.qty).toFixed(2)}</div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}>✕</button>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: 12, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, color: "#16a34a", fontWeight: 700 }}>🌱 Impacto de este pedido</div>
                    <div style={{ fontSize: 13, color: "#15803d" }}>Ahorro: <b>{totalCO2.toFixed(1)} kg CO₂</b> = {(totalCO2 / 21).toFixed(1)} árboles</div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, marginBottom: 16 }}>
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button style={{ ...styles.addBtn, padding: "14px 0", fontSize: 15 }}
                    onClick={() => { showNotif("Pedido procesado. Recibirás confirmación por email."); setCart([]); setCartOpen(false); }}>
                    ✅ Confirmar Pedido
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

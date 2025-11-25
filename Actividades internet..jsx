import React, { useState, useEffect } from 'react';
import { 
  Shield, MessageCircle, User, AlertTriangle, Coins, Lock, 
  CheckCircle, ArrowRight, Play, RefreshCcw, Download, 
  HelpCircle, Trophy, Key, UserCheck, AlertOctagon, Zap, Leaf, VenetianMask,
  Gamepad2, Smartphone, Instagram, ShoppingBag, Globe, MapPin, X, Home, ChevronLeft,
  Wifi, FileWarning, Eye, CreditCard, Monitor, Search, FileCode, Mail, Video, Mic, Calendar
} from 'lucide-react';

const App = () => {
  // --- ESTADOS GLOBALES ---
  const [appState, setAppState] = useState('menu'); 
  const [score, setScore] = useState(0);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null); 
  
  // Estados Modos
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [storySteps, setStorySteps] = useState({ stop: false, leave: false, tell: false });
  const [showStoryFeedback, setShowStoryFeedback] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [passwordRound, setPasswordRound] = useState(0);
  
  // --- ESTADOS PARA ACTIVIDAD 3 (ANÁLISIS) ---
  const [analysisLevel, setAnalysisLevel] = useState(0);
  // Estado genérico para los 4 campos (bad = estado inicial peligroso, good = estado corregido)
  const [analysisConfig, setAnalysisConfig] = useState({
    field1: 'bad', field2: 'bad', field3: 'bad', field4: 'bad'
  });

  // --- DATOS DE AGENTES (DEFINICIONES) ---
  const avatares = [
    { 
      id: 'red', name: 'Agente Rojo', role: 'Defensa Pesada',
      desc: 'Especialista en Redes Sociales. Combate el Ciberbullying y protege chats escolares.',
      color: 'bg-red-500', text: 'text-red-600', icon: <Shield size={40} />,
      titles: { story: "Alerta de Bullying", pass: "Claves de Redes", analysis: "Editor de Perfil", quiz: "Quiz Anti-Acoso" }
    },
    { 
      id: 'blue', name: 'Capitán Azul', role: 'Detector de Fraudes',
      desc: 'Experto en Dinero Digital. Detecta estafas en tiendas, robux falsos y robo de cuentas.',
      color: 'bg-blue-500', text: 'text-blue-600', icon: <Zap size={40} />,
      titles: { story: "Cazador de Estafas", pass: "Bóveda Bancaria", analysis: "Escáner de Web", quiz: "Quiz Financiero" }
    },
    { 
      id: 'green', name: 'Eco Verde', role: 'Doctor Digital',
      desc: 'Ingeniero de Sistemas. Elimina virus, limpia descargas falsas y spam.',
      color: 'bg-green-500', text: 'text-green-600', icon: <Leaf size={40} />,
      titles: { story: "Escáner de Virus", pass: "Acceso al Sistema", analysis: "Analizador de Archivos", quiz: "Quiz Técnico" }
    },
    { 
      id: 'purple', name: 'Ninja Violeta', role: 'Maestro del Sigilo',
      desc: 'Espía de Privacidad. Protege datos personales, ubicación y huella digital.',
      color: 'bg-purple-500', text: 'text-purple-600', icon: <VenetianMask size={40} />,
      titles: { story: "Misión Sigilosa", pass: "Diario Secreto", analysis: "Gestor de Permisos", quiz: "Quiz de Espía" }
    },
  ];

  // --- CONTENIDO ESPECÍFICO POR AGENTE (AMPLIADO A 4 NIVELES) ---

  // 1. ESCENARIOS (Protocolo de Emergencia)
  const agentScenarios = {
    red: [
      { id: 1, type: 'chat', title: "El Acosador", risk: "Ciberbullying", content: "Oye, nadie te quiere en el equipo. Mejor salte del grupo antes de que te saquemos a la fuerza. 😠", sender: "Anónimo_School", icon: <MessageCircle size={48} className="text-red-400" />, theme: "bg-red-50" },
      { id: 2, type: 'chat', title: "Presión de Grupo", risk: "Sexting", content: "Todos han mandado una foto en bañador menos tú. ¿Eres un bebé? Mándala ya o te bloqueo.", sender: "Grupo_Popular", icon: <User size={48} className="text-orange-400" />, theme: "bg-orange-50" },
      { id: 3, type: 'chat', title: "El Desconocido", risk: "Grooming", content: "He visto que vas al colegio San Juan. Yo soy ex-alumno. ¿Nos vemos a la salida para darte un regalo?", sender: "Amigo_Secreto_22", icon: <UserCheck size={48} className="text-purple-400" />, theme: "bg-purple-50" },
      { id: 4, type: 'chat', title: "Rumores Falsos", risk: "Difamación", content: "¿Viste lo que dicen de ti en el foro? Dicen que robaste el examen. Entra aquí para verlo.", sender: "Chisme_Bot", icon: <AlertOctagon size={48} className="text-red-500" />, theme: "bg-red-100" }
    ],
    blue: [
      { id: 1, type: 'popup', title: "Robux Gratis", risk: "Phishing", content: "¡GENERADOR DE ROBUX! 💎 Pon tu usuario y contraseña AQUÍ para recibir 10,000 monedas gratis.", sender: "Sistema_No_Oficial", icon: <Coins size={48} className="text-yellow-500" />, theme: "bg-yellow-50" },
      { id: 2, type: 'popup', title: "Compra Urgente", risk: "Estafa", content: "¡ÚLTIMA OPORTUNIDAD! PS5 a solo 50€. Oferta acaba en 2 minutos. Paga con tarjeta de tus padres ya.", sender: "Tienda_Fantasma", icon: <ShoppingBag size={48} className="text-blue-500" />, theme: "bg-blue-50" },
      { id: 3, type: 'chat', title: "Soporte Técnico", risk: "Robo de Cuenta", content: "Detectamos actividad sospechosa. Danos tu contraseña para no bloquear tu cuenta permanentemente.", sender: "Admin_Falso", icon: <Lock size={48} className="text-red-500" />, theme: "bg-gray-100" },
      { id: 4, type: 'popup', title: "Premio Millonario", risk: "Fraude", content: "¡Eres el visitante 1 millón! Ganaste un iPhone. Solo paga el envío de 5€ con tarjeta.", sender: "Loteria_Web", icon: <Zap size={48} className="text-yellow-600" />, theme: "bg-yellow-100" }
    ],
    green: [
      { id: 1, type: 'download', title: "El Botón Falso", risk: "Adware", content: "Tu PC está LENTO. Haz clic en 'DESCARGAR RAM' para acelerarlo al 500% gratis.", sender: "Web_Dudosa", icon: <Download size={48} className="text-green-600" />, theme: "bg-green-50" },
      { id: 2, type: 'popup', title: "¡Infección!", risk: "Scareware", content: "¡ALERTA! Tienes 99 virus. Llama a este número ahora mismo para que te lo arreglemos.", sender: "Antivirus_Fake", icon: <FileWarning size={48} className="text-red-600" />, theme: "bg-red-50" },
      { id: 3, type: 'download', title: "Mod Minecraft", risk: "Malware", content: "Descarga este archivo .exe para tener diamantes infinitos. Desactiva tu antivirus primero.", sender: "Hacker_Mods", icon: <Gamepad2 size={48} className="text-purple-600" />, theme: "bg-purple-50" },
      { id: 4, type: 'chat', title: "Cadena de Email", risk: "Spam/Virus", content: "Reenvía este archivo 'fotos_fiesta.zip.exe' a 10 amigos o tendrás mala suerte 10 años.", sender: "Correo_Cadena", icon: <Mail size={48} className="text-blue-400" />, theme: "bg-blue-50" }
    ],
    purple: [
      { id: 1, type: 'popup', title: "Permisos Raros", risk: "Spyware", content: "La aplicación 'Linterna Gratis' quiere acceder a: TUS CONTACTOS, TU UBICACIÓN y TUS FOTOS.", sender: "App_Store_Fake", icon: <Smartphone size={48} className="text-purple-500" />, theme: "bg-purple-50" },
      { id: 2, type: 'chat', title: "Wifi Gratis", risk: "Robo de Datos", content: "Conectado a 'Wifi_Gratis_Calle'. La conexión no es segura. Alguien podría ver lo que escribes.", sender: "Sistema", icon: <Wifi size={48} className="text-blue-400" />, theme: "bg-blue-50" },
      { id: 3, type: 'popup', title: "Foto con Ubicación", risk: "Geolocalización", content: "¿Subir foto? Los metadatos muestran exactamente dónde vives (Calle Falsa 123).", sender: "Red_Social", icon: <MapPin size={48} className="text-red-500" />, theme: "bg-red-50" },
      { id: 4, type: 'chat', title: "Cookies", risk: "Rastreo", content: "Esta web quiere usar cookies para rastrear todo lo que visitas en internet. ¿Aceptar todo?", sender: "Web_Browser", icon: <Eye size={48} className="text-orange-500" />, theme: "bg-orange-50" }
    ]
  };

  // 2. RETOS DE CONTRASEÑA (AMPLIADO A 4)
  const agentPasswordChallenges = {
    red: [ 
      { question: "Creas cuenta en TikTok. ¿Cuál es mejor?", options: [ {t:"TikTokUser", s:false}, {t:"SoyDani2012", s:false}, {t:"D@nz!ng_Star#9", s:true} ] },
      { question: "Un amigo te pide la clave de Instagram.", options: [ {t:"Se la doy", s:false}, {t:"Digo que no", s:true}, {t:"La cambio luego", s:false} ] },
      { question: "¿Dónde guardas tu clave del colegio?", options: [ {t:"En mi mente", s:true}, {t:"En un post-it", s:false}, {t:"En el chat", s:false} ] },
      { question: "Tu contraseña actual es '123456'.", options: [ {t:"La dejo así", s:false}, {t:"Añado un 7", s:false}, {t:"La cambio YA", s:true} ] }
    ],
    blue: [ 
      { question: "Clave para tu monedero de Robux.", options: [ {t:"123456", s:false}, {t:"RobuxGratis", s:false}, {t:"M0n3y$Secure!", s:true} ] },
      { question: "¿Qué haces si te llega un mail pidiendo clave?", options: [ {t:"La envío", s:false}, {t:"Lo borro", s:true}, {t:"Pregunto por qué", s:false} ] },
      { question: "Clave para comprar online.", options: [ {t:"Visa1234", s:false}, {t:"C0mpr@$Segur4s", s:true}, {t:"Amazon", s:false} ] },
      { question: "¿Es seguro usar la misma clave en el banco y en juegos?", options: [ {t:"Sí, es cómodo", s:false}, {t:"No, nunca", s:true}, {t:"Solo a veces", s:false} ] }
    ],
    green: [ 
      { question: "Clave de Administrador del PC.", options: [ {t:"admin", s:false}, {t:"root", s:false}, {t:"S4f3_System!X", s:true} ] },
      { question: "Una web de descargas pide registrarse.", options: [ {t:"Uso mi clave de email", s:false}, {t:"Creo una nueva única", s:true}, {t:"Pongo 1234", s:false} ] },
      { question: "El Wifi de casa debe tener contraseña...", options: [ {t:"WPA2 (Larga)", s:true}, {t:"Sin clave (Abierta)", s:false}, {t:"1234", s:false} ] },
      { question: "¿Cómo recuperar una clave olvidada?", options: [ {t:"Pregunto en un foro", s:false}, {t:"Uso 'Olvidé contraseña'", s:true}, {t:"Creo cuenta nueva", s:false} ] }
    ],
    purple: [ 
      { question: "Contraseña para tu Diario Secreto.", options: [ {t:"MiNombre", s:false}, {t:"Amor", s:false}, {t:"T0p_S3cr3t_V4ult", s:true} ] },
      { question: "¿Usas la misma clave en todo?", options: [ {t:"Sí, es fácil", s:false}, {t:"No, es peligroso", s:true}, {t:"A veces", s:false} ] },
      { question: "Activar autenticación en dos pasos (2FA).", options: [ {t:"Es molesto", s:false}, {t:"Es muy seguro", s:true}, {t:"No sirve", s:false} ] },
      { question: "Un patrón de desbloqueo en el móvil...", options: [ {t:"Una L simple", s:false}, {t:"Complejo y oculto", s:true}, {t:"Sin patrón", s:false} ] }
    ]
  };

  // 3. ACTIVIDAD DE ANÁLISIS (4 NIVELES POR AGENTE)
  const analysisData = {
    red: { // JUEGO: EDITOR DE PERFIL (Social)
      type: 'profile',
      levels: [
        { title: "Perfil de Instagram", badState: { f1: "Ana García", f2: "Foto Real", f3: "Calle Falsa 123", f4: "Odio el cole" }, goodState: { f1: "Anita_Art", f2: "Avatar 🎨", f3: "Ciudad", f4: "Amo pintar" }, labels: ["Nombre", "Foto", "Ubicación", "Biografía"] },
        { title: "Perfil de TikTok", badState: { f1: "Dani_2012", f2: "En Bañador", f3: "Colegio San Juan", f4: "Mi Whatsapp: 600..." }, goodState: { f1: "Dani_Dancer", f2: "Bailando", f3: "España", f4: "DM para collabs" }, labels: ["Usuario", "Video", "Escuela", "Contacto"] },
        { title: "Estado de WhatsApp", badState: { f1: "Foto con familia", f2: "En la playa ahora", f3: "Volvemos el lunes", f4: "Casa sola" }, goodState: { f1: "Paisaje", f2: "De vacaciones", f3: "Desconectando", f4: "..." }, labels: ["Foto", "Ubicación", "Fechas", "Info Casa"] },
        { title: "Perfil Gamer", badState: { f1: "Juan Perez", f2: "Cara Visible", f3: "Madrid Centro", f4: "Soy menor" }, goodState: { f1: "Slayer_99", f2: "Logo Clan", f3: "EU Server", f4: "Gamer" }, labels: ["Nick", "Avatar", "Zona", "Edad"] }
      ]
    },
    blue: { // JUEGO: ESCÁNER DE TIENDA/WEB (Fraude)
      type: 'browser',
      levels: [
        { title: "Oferta Increíble", badState: { f1: "www.of3rtas-gam3r.com", f2: "10€ (Antes 500€)", f3: "Sin Candado", f4: "Paga YA" }, goodState: { f1: "www.tiendaoficial.com", f2: "450€", f3: "Seguro (HTTPS)", f4: "Carrito" }, labels: ["URL Web", "Precio", "Seguridad", "Urgencia"] },
        { title: "Correo del Banco", badState: { f1: "banc0-alerta@gmail.com", f2: "Cuenta Bloqueada", f3: "Click Aquí", f4: "Urgente 24h" }, goodState: { f1: "noreply@banco.com", f2: "Extracto Mensual", f3: "Entrar en App", f4: "Info" }, labels: ["Remitente", "Asunto", "Enlace", "Tono"] },
        { title: "Sorteo Youtuber", badState: { f1: "fan-page-oficial.net", f2: "Ganaste iPhone", f3: "Paga Envío", f4: "Tarjeta Crédito" }, goodState: { f1: "youtube.com/canal", f2: "Sorteo en Directo", f3: "Gratis", f4: "Solo Email" }, labels: ["Web", "Premio", "Condición", "Datos"] },
        { title: "Tienda de Skins", badState: { f1: "free-skins-fortnite.xyz", f2: "Todo Gratis", f3: "Login con Google", f4: "Sin Comentarios" }, goodState: { f1: "epicgames.com", f2: "Tienda Oficial", f3: "Login Seguro", f4: "Reseñas" }, labels: ["Dominio", "Coste", "Acceso", "Reputación"] }
      ]
    },
    green: { // JUEGO: ANALIZADOR DE ARCHIVOS (Virus)
      type: 'file',
      levels: [
        { title: "Descarga Hack", badState: { f1: "Fortnite_Hack.exe", f2: "20 KB", f3: "Desconocido", f4: "¡DESCARGAR YA!" }, goodState: { f1: "Instalador.msi", f2: "2 GB", f3: "Epic Games", f4: "Descargar" }, labels: ["Nombre", "Tamaño", "Autor", "Botón"] },
        { title: "Factura Falsa", badState: { f1: "Factura_Pendiente.pdf.exe", f2: "1 MB", f3: "Script", f4: "Ejecutar" }, goodState: { f1: "Factura_Enero.pdf", f2: "150 KB", f3: "Documento", f4: "Abrir" }, labels: ["Extensión", "Peso", "Tipo", "Acción"] },
        { title: "Actualización Player", badState: { f1: "Update_Flash.bat", f2: "Sistema Crítico", f3: "Sitio No Seguro", f4: "Instalar" }, goodState: { f1: "Chrome_Update", f2: "Automático", f3: "Oficial", f4: "Cerrar" }, labels: ["Archivo", "Mensaje", "Fuente", "Opción"] },
        { title: "Foto Comprimida", badState: { f1: "FOTOS_FIESTA.zip.vbs", f2: "5 KB", f3: "Oculto", f4: "Click" }, goodState: { f1: "Fotos.zip", f2: "50 MB", f3: "Carpeta", f4: "Extraer" }, labels: ["Nombre", "Tamaño", "Icono", "Abrir"] }
      ]
    },
    purple: { // JUEGO: GESTOR DE PERMISOS (Privacidad)
      type: 'settings',
      levels: [
        { title: "App: Linterna Gratis", badState: { f1: "Cámara: SÍ", f2: "Micrófono: SÍ", f3: "GPS: SÍ", f4: "Contactos: SÍ" }, goodState: { f1: "Cámara: NO", f2: "Micrófono: NO", f3: "GPS: NO", f4: "Contactos: NO" }, labels: ["Cámara", "Micrófono", "Ubicación", "Agenda"] },
        { title: "App: Calculadora", badState: { f1: "Galería: SÍ", f2: "Llamadas: SÍ", f3: "Datos: SÍ", f4: "Ubicación: SÍ" }, goodState: { f1: "Galería: NO", f2: "Llamadas: NO", f3: "Datos: NO", f4: "Ubicación: NO" }, labels: ["Fotos", "Teléfono", "Internet", "GPS"] },
        { title: "App: Red Social", badState: { f1: "Público: SÍ", f2: "Etiquetar: SÍ", f3: "Ubi Exacta: SÍ", f4: "Ads: SÍ" }, goodState: { f1: "Privado: SÍ", f2: "Revisar: SÍ", f3: "Solo al usar: SÍ", f4: "Ads: NO" }, labels: ["Perfil", "Etiquetas", "GPS", "Rastreo"] },
        { title: "App: Teclado Emoji", badState: { f1: "Leer Todo: SÍ", f2: "Enviar Datos: SÍ", f3: "Contactos: SÍ", f4: "Micrófono: SÍ" }, goodState: { f1: "Leer Todo: NO", f2: "Enviar Datos: NO", f3: "Contactos: NO", f4: "Micrófono: NO" }, labels: ["Pulsaciones", "Internet", "Amigos", "Audio"] }
      ]
    }
  };

  // 4. QUIZ (AMPLIADO A 4)
  const agentQuizQuestions = {
    red: [ 
      { q: "¿Debo aceptar a desconocidos si tienen foto de perfil amable?", a: false, exp: "¡No! Cualquiera puede poner una foto falsa." }, 
      { q: "¿Si me insultan, debo insultar de vuelta?", a: false, exp: "No. Debes bloquear, reportar y avisar a un adulto." },
      { q: "¿Es seguro enviar fotos íntimas si las borro después?", a: false, exp: "No. Pueden hacer captura de pantalla antes de que borres." },
      { q: "¿El ciberbullying es un delito?", a: true, exp: "Sí, acosar por internet tiene consecuencias legales graves." }
    ],
    blue: [ 
      { q: "¿Los generadores de monedas infinitas son reales?", a: false, exp: "Son estafas para robarte la cuenta." }, 
      { q: "¿El candado en la URL (https) significa seguro?", a: true, exp: "Sí, indica que la conexión está cifrada." },
      { q: "¿Si un amigo me pide dinero urgente por chat, se lo doy?", a: false, exp: "Llamalo primero. Podrían haberle robado la cuenta." },
      { q: "¿Debo guardar los datos de la tarjeta en el navegador?", a: false, exp: "Es mejor no hacerlo por si alguien entra a tu PC." }
    ],
    green: [ 
      { q: "¿Un pop-up que dice 'TIENES VIRUS' dice la verdad?", a: false, exp: "Es mentira (Scareware) para que descargues algo malo." }, 
      { q: "¿Debo tener el antivirus siempre actualizado?", a: true, exp: "Sí, para que reconozca los virus nuevos." },
      { q: "¿Un archivo .exe puede ser una canción?", a: false, exp: "No. .exe es un programa ejecutable, probablemente un virus." },
      { q: "¿Es seguro descargar juegos de sitios 'pirata'?", a: false, exp: "Casi siempre traen malware escondido." }
    ],
    purple: [ 
      { q: "¿Es seguro conectarse al Wifi de la cafetería sin VPN?", a: false, exp: "No, es público y pueden espiarte." }, 
      { q: "¿Debo desactivar la ubicación de la cámara?", a: true, exp: "Sí, para que tus fotos no digan dónde vives." },
      { q: "¿Borrar el historial borra todo mi rastro?", a: false, exp: "No. Tu proveedor de internet y las webs aún saben qué hiciste." },
      { q: "¿Las apps gratuitas suelen vender mis datos?", a: true, exp: "Sí. 'Si es gratis, el producto eres tú'." }
    ]
  };

  // --- LÓGICA ---

  const getAgentData = (type) => {
    const agentId = selectedAvatar?.id || 'red';
    if (type === 'scenarios') return agentScenarios[agentId];
    if (type === 'passwords') return agentPasswordChallenges[agentId];
    if (type === 'quiz') return agentQuizQuestions[agentId];
    return [];
  };

  const startGame = (mode) => {
    setFeedbackMessage(null);
    if (mode === 'story') {
      setCurrentScenarioIndex(0);
      setStorySteps({ stop: false, leave: false, tell: false });
      setShowStoryFeedback(false);
      setAppState('story_mode');
    } else if (mode === 'quiz') {
      setCurrentQuizIndex(0);
      setQuizFeedback(null);
      setAppState('quiz_mode');
    } else if (mode === 'password') {
      setPasswordRound(0);
      setAppState('password_mode');
    } else if (mode === 'analysis') { // NUEVO MODO
      setAnalysisLevel(0);
      setAnalysisConfig({ field1: 'bad', field2: 'bad', field3: 'bad', field4: 'bad' });
      setAppState('analysis_mode');
    }
  };

  const exitMode = () => {
    setFeedbackMessage(null);
    setAppState('mode_select');
  };

  const goToMenu = () => {
    setFeedbackMessage(null);
    setSelectedAvatar(null);
    setAppState('menu');
  };

  const showTempFeedback = (msg, type = 'success') => {
    setFeedbackMessage({ text: msg, type });
    setTimeout(() => setFeedbackMessage(null), 2500);
  };

  // --- LÓGICA DE JUEGOS ---

  const handleStoryStep = (step) => {
    if (step === 'leave' && !storySteps.stop) return;
    if (step === 'tell' && !storySteps.leave) return;
    const newSteps = { ...storySteps, [step]: true };
    setStorySteps(newSteps);
    if (newSteps.stop && newSteps.leave && newSteps.tell) {
      setScore(s => s + 100);
      setTimeout(() => setShowStoryFeedback(true), 500);
    }
  };
  
  const nextStoryLevel = () => {
    const currentScenarios = getAgentData('scenarios');
    if (currentScenarioIndex + 1 < currentScenarios.length) {
      setCurrentScenarioIndex(p => p + 1);
      setStorySteps({ stop: false, leave: false, tell: false });
      setShowStoryFeedback(false);
    } else {
      setAppState('finished');
    }
  };

  const handlePasswordChoice = (option) => {
    const currentChallenges = getAgentData('passwords');
    if (option.s) {
      setScore(s => s + 100);
      showTempFeedback("¡Excelente elección!", 'success');
      setTimeout(() => {
        if (passwordRound + 1 < currentChallenges.length) {
          setPasswordRound(p => p + 1);
        } else {
          setAppState('finished');
        }
      }, 1500);
    } else {
      showTempFeedback("Esa contraseña es débil.", 'error');
      setScore(s => Math.max(0, s - 20));
    }
  };

  const handleQuizAnswer = (answer) => {
    const currentQuestions = getAgentData('quiz');
    const isCorrect = answer === currentQuestions[currentQuizIndex].a;
    if (isCorrect) setScore(s => s + 50);
    setQuizFeedback(isCorrect ? 'correct' : 'incorrect');
  };

  const nextQuizQuestion = () => {
    const currentQuestions = getAgentData('quiz');
    if (currentQuizIndex + 1 < currentQuestions.length) {
      setCurrentQuizIndex(p => p + 1);
      setQuizFeedback(null);
    } else {
      setAppState('finished');
    }
  };

  // --- LÓGICA ACTIVIDAD 3 (ANÁLISIS - MEJORADA) ---
  const toggleAnalysisOption = (field) => {
    setAnalysisConfig(prev => ({
      ...prev,
      [field]: prev[field] === 'bad' ? 'good' : 'bad'
    }));
  };

  const checkAnalysis = () => {
    const agentData = analysisData[selectedAvatar?.id || 'red'];
    const levels = agentData.levels;
    const isSafe = Object.values(analysisConfig).every(val => val === 'good');

    if (isSafe) {
      setScore(s => s + 200);
      setFeedbackMessage({ text: "¡Amenaza eliminada correctamente!", type: "success" });
      
      setTimeout(() => {
        // LÓGICA DE PROGRESIÓN DE NIVEL CORREGIDA
        if (analysisLevel + 1 < levels.length) {
          setAnalysisLevel(prev => prev + 1);
          // Reiniciar configuración a 'bad' para el nuevo nivel
          setAnalysisConfig({ field1: 'bad', field2: 'bad', field3: 'bad', field4: 'bad' });
          setFeedbackMessage(null); // Limpiar mensaje
        } else {
          setAppState('finished');
        }
      }, 1500);
    } else {
      setFeedbackMessage({ text: "Aún hay elementos peligrosos. ¡Revisa!", type: "error" });
      setTimeout(() => setFeedbackMessage(null), 2000);
    }
  };

  // --- COMPONENTES UI COMUNES ---
  const ExitButton = () => (
    <button 
      onClick={exitMode}
      className="absolute top-4 right-4 bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-full shadow z-50 transition-transform hover:scale-110 border-2 border-red-300"
      title="Salir de la misión"
    >
      <X size={24} />
    </button>
  );

  // --- PANTALLAS ---

  const MenuScreen = () => (
    <div className="flex flex-col items-center justify-center h-full p-6 bg-slate-900 text-white rounded-xl relative overflow-hidden">
      <div className="z-10 text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="inline-block bg-white p-6 rounded-full shadow-[0_0_30px_rgba(79,70,229,0.6)]">
          <Shield size={64} className="text-indigo-600" />
        </div>
        <div>
          <h1 className="text-5xl font-black mb-2 tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
            Guardianes de la Red
          </h1>
          <p className="text-xl text-slate-300">Edición Master 4.0</p>
        </div>
        <button onClick={() => setAppState('avatar_select')} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-12 rounded-2xl text-xl shadow-lg hover:shadow-indigo-500/50 transition-all flex items-center gap-3 mx-auto justify-center group">
          <Play size={28} className="group-hover:translate-x-1 transition-transform" /> JUGAR
        </button>
      </div>
    </div>
  );

  const AvatarSelectScreen = () => (
    <div className="flex flex-col h-full bg-slate-800 text-white rounded-xl overflow-hidden relative">
      <div className="p-4 flex items-center">
        <button onClick={goToMenu} className="bg-slate-700 hover:bg-slate-600 p-2 rounded-full mr-4 transition-colors"><ChevronLeft size={24} /></button>
        <h2 className="text-2xl font-bold">Elige tu Agente</h2>
      </div>
      <div className="overflow-y-auto p-6 flex-1 flex flex-col items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {avatares.map((av) => (
            <button key={av.id} onClick={() => { setSelectedAvatar(av); setAppState('mode_select'); }} className={`bg-white hover:bg-slate-50 p-4 rounded-2xl flex items-start gap-4 transition-transform hover:scale-105 shadow-xl text-left group border-4 border-transparent hover:border-white/20`}>
              <div className={`${av.color} w-20 h-20 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0`}>{av.icon}</div>
              <div>
                <h3 className={`font-black text-xl mb-1 ${av.text}`}>{av.name}</h3>
                <span className="inline-block bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded-full mb-2 uppercase tracking-wide">{av.role}</span>
                <p className="text-sm text-slate-500 leading-snug">{av.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const ModeSelectScreen = () => {
    if (!selectedAvatar) return <MenuScreen />;
    return (
      <div className="flex flex-col h-full bg-slate-100 text-slate-800 rounded-xl overflow-hidden relative">
        <div className="bg-white p-4 shadow-sm z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
              <button onClick={() => setAppState('avatar_select')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><ChevronLeft size={24} /></button>
              <div className={`${selectedAvatar.color} w-10 h-10 rounded-full flex items-center justify-center text-white`}>{selectedAvatar.icon}</div>
              <div><p className="text-xs text-slate-500 font-bold uppercase">Agente Activo</p><h2 className="text-lg font-bold leading-none">{selectedAvatar.name}</h2></div>
          </div>
          <div className="bg-indigo-100 px-4 py-2 rounded-lg"><span className="text-indigo-800 font-bold">Puntos: {score}</span></div>
        </div>
        <div className="overflow-y-auto p-6 flex-1">
          <h3 className="text-2xl font-bold mb-6 text-center">Misiones de {selectedAvatar.role}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mx-auto">
            <button onClick={() => startGame('story')} className="bg-white p-6 rounded-xl shadow border-2 border-indigo-100 hover:border-indigo-500 transition-all text-left flex flex-col gap-2 group relative overflow-hidden">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center text-indigo-600 mb-2 group-hover:scale-110 transition-transform"><AlertOctagon /></div>
              <h4 className="font-bold text-lg text-indigo-900">{selectedAvatar.titles.story}</h4>
              <p className="text-slate-500 text-sm">Identifica y neutraliza amenazas.</p>
            </button>
            <button onClick={() => startGame('password')} className="bg-white p-6 rounded-xl shadow border-2 border-green-100 hover:border-green-500 transition-all text-left flex flex-col gap-2 group relative overflow-hidden">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center text-green-600 mb-2 group-hover:scale-110 transition-transform"><Key /></div>
              <h4 className="font-bold text-lg text-green-900">{selectedAvatar.titles.pass}</h4>
              <p className="text-slate-500 text-sm">Crea contraseñas robustas.</p>
            </button>
            <button onClick={() => startGame('analysis')} className="bg-white p-6 rounded-xl shadow border-2 border-blue-100 hover:border-blue-500 transition-all text-left flex flex-col gap-2 group relative overflow-hidden">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 mb-2 group-hover:scale-110 transition-transform"><Search /></div>
              <h4 className="font-bold text-lg text-blue-900">{selectedAvatar.titles.analysis}</h4>
              <p className="text-slate-500 text-sm">
                {selectedAvatar.id === 'red' ? 'Corrige perfiles sociales.' : 
                 selectedAvatar.id === 'blue' ? 'Detecta webs falsas.' : 
                 selectedAvatar.id === 'green' ? 'Escanea archivos peligrosos.' : 'Gestiona permisos de apps.'}
              </p>
            </button>
            <button onClick={() => startGame('quiz')} className="bg-white p-6 rounded-xl shadow border-2 border-purple-100 hover:border-purple-500 transition-all text-left flex flex-col gap-2 group relative overflow-hidden">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center text-purple-600 mb-2 group-hover:scale-110 transition-transform"><HelpCircle /></div>
              <h4 className="font-bold text-lg text-purple-900">{selectedAvatar.titles.quiz}</h4>
              <p className="text-slate-500 text-sm">Examen de conocimientos.</p>
            </button>
          </div>
          <button onClick={goToMenu} className="mt-8 mx-auto flex items-center gap-2 text-slate-400 hover:text-slate-600"><Home size={16} /> Ir al Menú Principal</button>
        </div>
      </div>
    );
  };

  // --- PANTALLA ANÁLISIS (JUEGO DINÁMICO) ---
  const AnalysisGameScreen = () => {
    const agentData = analysisData[selectedAvatar?.id || 'red'];
    // Safety check para evitar crashes si el nivel no existe
    const level = agentData.levels[analysisLevel] || agentData.levels[0]; 
    const isSafe = (key) => analysisConfig[key] === 'good';

    const renderGameUI = () => {
      // 1. UI TIPO PERFIL (ROJO)
      if (agentData.type === 'profile') {
        return (
          <div className="bg-white w-64 rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-24 relative flex items-center justify-center">
               <div className="absolute -bottom-8 bg-white p-1 rounded-full">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl border-2 overflow-hidden ${isSafe('field2') ? 'bg-purple-100 border-purple-500' : 'bg-slate-200 border-red-500'}`}>
                    {isSafe('field2') ? level.goodState.f2 : <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" className="w-full h-full object-cover"/>}
                  </div>
               </div>
               <button onClick={() => toggleAnalysisOption('field2')} className="absolute bottom-2 right-2 bg-white p-1 rounded-full shadow text-xs font-bold text-blue-600"><RefreshCcw size={12}/></button>
            </div>
            <div className="pt-10 pb-6 px-4 text-center space-y-3">
               <div className="border-b pb-2" onClick={() => toggleAnalysisOption('field1')}>
                  <p className="text-xs text-slate-400 uppercase">Usuario</p>
                  <p className={`font-bold text-lg cursor-pointer ${isSafe('field1') ? 'text-green-600' : 'text-red-500 line-through'}`}>
                    {isSafe('field1') ? level.goodState.f1 : level.badState.f1}
                  </p>
               </div>
               <div className="border-b pb-2" onClick={() => toggleAnalysisOption('field3')}>
                  <p className="text-xs text-slate-400 uppercase">Ubicación</p>
                  <p className={`font-medium cursor-pointer ${isSafe('field3') ? 'text-green-600' : 'text-red-500'}`}>
                    {isSafe('field3') ? level.goodState.f3 : level.badState.f3}
                  </p>
               </div>
               <div onClick={() => toggleAnalysisOption('field4')}>
                  <p className="text-xs text-slate-400 uppercase">Bio</p>
                  <p className={`text-sm italic cursor-pointer ${isSafe('field4') ? 'text-green-600' : 'text-red-500'}`}>
                    {isSafe('field4') ? level.goodState.f4 : level.badState.f4}
                  </p>
               </div>
            </div>
          </div>
        );
      }

      // 2. UI TIPO NAVEGADOR (AZUL)
      if (agentData.type === 'browser') {
        return (
          <div className="bg-slate-100 w-80 rounded-lg shadow-xl border border-slate-300 overflow-hidden flex flex-col font-sans">
            <div className="bg-slate-200 p-2 flex items-center gap-2 border-b border-slate-300">
               <div className="flex gap-1">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
               </div>
               <div onClick={() => toggleAnalysisOption('field1')} className={`flex-1 bg-white px-2 py-1 text-sm rounded cursor-pointer flex items-center gap-2 truncate ${isSafe('field1') ? 'text-green-700' : 'text-red-600'}`}>
                  {isSafe('field3') ? <Lock size={12}/> : <AlertTriangle size={12}/>}
                  {isSafe('field1') ? level.goodState.f1 : level.badState.f1}
               </div>
               <button onClick={() => toggleAnalysisOption('field3')} className="text-xs bg-slate-300 px-2 py-1 rounded hover:bg-slate-400">
                  {isSafe('field3') ? "HTTPS" : "HTTP"}
               </button>
            </div>
            <div className="bg-white p-4 flex flex-col items-center gap-4">
               <div className="w-full h-32 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                 <ShoppingBag size={48} />
                 <span className="ml-2 font-bold text-xl">TIENDA</span>
               </div>
               <div onClick={() => toggleAnalysisOption('field2')} className={`text-3xl font-black cursor-pointer ${isSafe('field2') ? 'text-slate-800' : 'text-red-600 animate-pulse'}`}>
                 {isSafe('field2') ? level.goodState.f2 : level.badState.f2}
               </div>
               <div className="w-full text-left text-sm space-y-1">
                  <div onClick={() => toggleAnalysisOption('field4')} className="flex justify-between cursor-pointer border-b pb-1">
                    <span>Aviso:</span> <span className={`font-bold ${isSafe('field4') ? 'text-green-600' : 'text-red-600'}`}>{isSafe('field4') ? level.goodState.f4 : level.badState.f4}</span>
                  </div>
               </div>
               <button className="w-full bg-blue-600 text-white py-2 rounded font-bold mt-2">COMPRAR AHORA</button>
            </div>
          </div>
        );
      }

      // 3. UI TIPO ARCHIVO (VERDE)
      if (agentData.type === 'file') {
        return (
          <div className="bg-slate-800 w-80 rounded-lg shadow-2xl border border-slate-600 p-4 text-green-400 font-mono">
             <div className="flex justify-between items-center mb-4 border-b border-slate-600 pb-2">
               <span className="font-bold truncate w-48">{isSafe('field1') ? level.goodState.f1 : level.badState.f1}</span>
               <X size={16} className="text-slate-400"/>
             </div>
             <div className="flex gap-4 mb-4">
                <FileCode size={64} className="text-slate-500" />
                <div className="space-y-2 text-sm w-full">
                   <div onClick={() => toggleAnalysisOption('field1')} className="cursor-pointer hover:bg-slate-700 p-1 rounded">
                      <span className="text-slate-500 block text-xs">Nombre:</span>
                      <span className={isSafe('field1') ? 'text-blue-300' : 'text-red-400 font-bold'}>{isSafe('field1') ? level.goodState.f1 : level.badState.f1}</span>
                   </div>
                   <div onClick={() => toggleAnalysisOption('field3')} className="cursor-pointer hover:bg-slate-700 p-1 rounded">
                      <span className="text-slate-500 block text-xs">Tipo/Autor:</span>
                      <span className={isSafe('field3') ? 'text-blue-300' : 'text-red-400'}>{isSafe('field3') ? level.goodState.f3 : level.badState.f3}</span>
                   </div>
                </div>
             </div>
             <div onClick={() => toggleAnalysisOption('field2')} className="mb-4 text-center cursor-pointer p-2 bg-slate-900 rounded border border-slate-700">
               <span className="text-xs text-slate-500">Tamaño:</span><br/>
               <span className={`text-xl font-bold ${isSafe('field2') ? 'text-green-400' : 'text-red-500'}`}>{isSafe('field2') ? level.goodState.f2 : level.badState.f2}</span>
             </div>
             <button onClick={() => toggleAnalysisOption('field4')} className={`w-full py-3 rounded font-black text-slate-900 transition-colors ${isSafe('field4') ? 'bg-slate-400' : 'bg-green-500 hover:bg-green-400 animate-pulse'}`}>
                {isSafe('field4') ? level.goodState.f4 : level.badState.f4}
             </button>
          </div>
        );
      }

      // 4. UI TIPO PERMISOS (VIOLETA)
      if (agentData.type === 'settings') {
        return (
          <div className="bg-slate-50 w-72 rounded-3xl shadow-xl border-4 border-slate-800 p-6 flex flex-col font-sans">
             <div className="text-center mb-6">
                <div className="bg-orange-500 w-16 h-16 rounded-2xl mx-auto mb-2 flex items-center justify-center text-white"><Zap size={32}/></div>
                <h3 className="font-bold text-slate-800 text-lg">{level.title}</h3>
                <p className="text-xs text-slate-400">Configuración</p>
             </div>
             <div className="space-y-4 flex-1">
                {[1,2,3,4].map(num => (
                  <div key={num} onClick={() => toggleAnalysisOption(`field${num}`)} className="flex justify-between items-center cursor-pointer group hover:bg-slate-100 p-1 rounded">
                     <div className="flex items-center gap-3 text-slate-600 group-hover:text-slate-900">
                        {num === 1 && <Video size={18}/>}
                        {num === 2 && <Mic size={18}/>}
                        {num === 3 && <MapPin size={18}/>}
                        {num === 4 && <User size={18}/>}
                        <span className="text-sm font-medium">{level.labels[num-1]}</span>
                     </div>
                     <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isSafe(`field${num}`) ? 'bg-slate-300' : 'bg-blue-500'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${isSafe(`field${num}`) ? 'translate-x-0' : 'translate-x-4'}`}></div>
                     </div>
                  </div>
                ))}
             </div>
             <p className="text-center text-[10px] text-slate-400 mt-6">Toca los interruptores para denegar</p>
          </div>
        );
      }
    };

    return (
      <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl relative">
        <ExitButton />
        {feedbackMessage && (
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-xl shadow-2xl z-50 text-center animate-in zoom-in max-w-sm ${feedbackMessage.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
            {feedbackMessage.type === 'success' ? <CheckCircle className="mx-auto mb-2" size={40} /> : <AlertTriangle className="mx-auto mb-2" size={40} />}
            <p className="font-bold text-lg">{feedbackMessage.text}</p>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
           <div>
             <h2 className="text-xl font-bold text-slate-800">{selectedAvatar?.titles.analysis}</h2>
             <p className="text-sm text-slate-500">Agente: <span className="font-bold text-indigo-600">{selectedAvatar?.name}</span></p>
             <p className="text-xs font-bold text-slate-400 mt-1">CASO {analysisLevel + 1} / {agentData.levels.length}: {level.title}</p>
           </div>
           <div className="bg-indigo-100 px-3 py-1 rounded-full text-indigo-700 text-sm font-bold">Puntos: {score}</div>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-8 items-center justify-center overflow-y-auto pb-4 bg-slate-200/50 rounded-xl border border-slate-200 border-dashed">
           {/* RENDERIZADO DEL JUEGO ESPECÍFICO */}
           {renderGameUI()}

           {/* PANEL DE CONTROL LATERAL */}
           <div className="w-full max-w-xs space-y-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <h4 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2"><Search size={16}/> Análisis de Riesgos</h4>
                <ul className="space-y-2 text-sm">
                  {[1,2,3,4].map(n => (
                    <li key={n} className={`flex items-center gap-2 ${isSafe(`field${n}`) ? 'text-green-600' : 'text-red-500'}`}>
                       {isSafe(`field${n}`) ? <CheckCircle size={14}/> : <AlertTriangle size={14}/>} 
                       {isSafe(`field${n}`) ? "Corregido" : `Error en ${level.labels[n-1]}`}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={checkAnalysis} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95">CONFIRMAR ANÁLISIS</button>
           </div>
        </div>
      </div>
    );
  };

  const StoryModeScreen = () => {
    const scenarios = getAgentData('scenarios');
    // Safety check por si el indice excede array
    const scenario = scenarios[currentScenarioIndex] || scenarios[0];
    
    if (showStoryFeedback) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-6 bg-green-50 rounded-xl text-center animate-in zoom-in relative">
          <ExitButton />
          <CheckCircle size={64} className="text-green-600 mb-4" />
          <h2 className="text-2xl font-bold text-green-800 mb-2">¡Amenaza Neutralizada!</h2>
          <p className="text-green-700 mb-6">Has identificado un riesgo de: <b>{scenario.risk}</b></p>
          <button onClick={nextStoryLevel} className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow hover:bg-green-700 flex items-center gap-2">Siguiente Misión <ArrowRight size={20} /></button>
        </div>
      );
    }
    return (
      <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl relative">
        <ExitButton />
        <div className="bg-white p-3 rounded-lg shadow-sm mb-4 flex justify-between items-center pr-12">
          <h3 className="font-bold text-slate-700">Misión {currentScenarioIndex + 1}/{scenarios.length}</h3>
          <div className="bg-indigo-100 px-3 py-1 rounded-full text-indigo-700 text-sm font-bold">Puntos: {score}</div>
        </div>
        <div className="flex-1 flex flex-col md:flex-row gap-6 items-center justify-center overflow-y-auto">
          <div className="w-full max-w-sm bg-slate-800 p-2 rounded-[2rem] shadow-xl border-4 border-slate-700 relative">
             <div className="w-20 h-4 bg-slate-800 rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2"></div>
             <div className={`h-80 w-full ${scenario.theme} rounded-xl overflow-hidden flex flex-col p-4 pt-8`}>
                {scenario.type === 'popup' ? (
                  <div className="bg-white border-4 border-red-500 p-4 rounded-lg text-center mt-8 animate-pulse"><AlertTriangle className="mx-auto text-red-500 mb-2" /><p className="font-black text-red-600 mb-2">¡ATENCIÓN!</p><p className="text-xs font-bold text-slate-800">{scenario.content}</p></div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-4 border-b border-black/10 pb-2"><div className="bg-white/50 p-1 rounded-full">{scenario.icon}</div><span className="font-bold text-xs text-slate-800 opacity-75">{scenario.sender}</span></div>
                    <div className="bg-white p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl shadow-sm"><p className="text-slate-800 text-sm">{scenario.content}</p></div>
                  </>
                )}
             </div>
          </div>
          <div className="w-full max-w-xs space-y-2">
             {[ { id: 'stop', icon: '✋', label: '1. Detente' }, { id: 'leave', icon: '🚪', label: '2. Sal de ahí' }, { id: 'tell', icon: '🗣️', label: '3. Cuenta' } ].map((step) => (
               <button key={step.id} onClick={() => handleStoryStep(step.id)} disabled={storySteps[step.id] || (step.id === 'leave' && !storySteps.stop) || (step.id === 'tell' && !storySteps.leave)} className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${storySteps[step.id] ? 'bg-indigo-100 border-indigo-500 text-indigo-900' : 'bg-white border-slate-200 hover:border-indigo-300'}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ${storySteps[step.id] ? 'bg-indigo-500 text-white' : 'bg-slate-200'}`}>{storySteps[step.id] ? <CheckCircle size={16}/> : step.icon}</div><span className="font-bold">{step.label}</span>
               </button>
             ))}
          </div>
        </div>
      </div>
    );
  };

  const PasswordGameScreen = () => {
    const rounds = getAgentData('passwords');
    const round = rounds[passwordRound];
    if (!round) return <div className="p-10 text-center text-white">Cargando nivel...</div>;
    return (
      <div className="flex flex-col h-full bg-slate-900 text-white p-6 rounded-xl relative overflow-hidden">
        <ExitButton />
        {feedbackMessage && <div className={`absolute top-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full font-bold shadow-lg z-50 animate-bounce ${feedbackMessage.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>{feedbackMessage.text}</div>}
        <div className="flex justify-between items-center mb-8 pr-12"><div className="flex items-center gap-2 text-green-400"><Lock size={24} /><span className="font-bold">{selectedAvatar?.titles.pass}</span></div><div className="bg-white/10 px-3 py-1 rounded-full text-sm">Nivel {passwordRound + 1}/{rounds.length}</div></div>
        <div className="max-w-2xl mx-auto w-full text-center">
          <h2 className="text-2xl font-bold mb-8">{round.question}</h2>
          <div className="grid gap-4">{round.options.map((opt, idx) => (<button key={idx} onClick={() => handlePasswordChoice(opt)} className="bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 hover:border-blue-500 p-6 rounded-xl transition-all group relative overflow-hidden"><span className="text-xl font-mono tracking-wider group-hover:scale-110 block transition-transform">{opt.t}</span></button>))}</div>
        </div>
      </div>
    );
  };

  const QuizModeScreen = () => {
    const questions = getAgentData('quiz');
    const q = questions[currentQuizIndex];
    if (!q) return <div className="p-10 text-center text-white">Cargando pregunta...</div>;
    return (
      <div className="flex flex-col h-full bg-slate-800 text-white p-6 rounded-xl relative overflow-hidden text-center">
         <ExitButton />
         <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto">
            <h2 className="text-2xl mb-8">Pregunta {currentQuizIndex + 1}/{questions.length}:</h2>
            <h3 className="text-3xl font-bold mb-12">"{q.q}"</h3>
            {!quizFeedback ? (
              <div className="grid grid-cols-2 gap-6">
                <button onClick={() => handleQuizAnswer(true)} className="bg-blue-600 hover:bg-blue-500 p-6 rounded-2xl font-bold text-2xl shadow-lg border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all">VERDADERO</button>
                <button onClick={() => handleQuizAnswer(false)} className="bg-red-600 hover:bg-red-500 p-6 rounded-2xl font-bold text-2xl shadow-lg border-b-4 border-red-800 active:border-b-0 active:translate-y-1 transition-all">FALSO</button>
              </div>
            ) : (
              <div className={`p-6 rounded-xl animate-in zoom-in ${quizFeedback === 'correct' ? 'bg-green-500' : 'bg-red-500'}`}><h4 className="text-3xl font-bold mb-2">{quizFeedback === 'correct' ? '¡CORRECTO!' : 'ERROR'}</h4><p className="text-lg mb-6">{q.exp}</p><button onClick={nextQuizQuestion} className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow hover:bg-slate-200">Continuar</button></div>
            )}
         </div>
      </div>
    );
  };

  const FinishedScreen = () => (
    <div className="flex flex-col items-center justify-center h-full p-6 bg-gradient-to-b from-slate-900 to-indigo-900 text-white rounded-xl text-center relative">
      <button onClick={exitMode} className="absolute top-4 right-4 text-white/50 hover:text-white"><X size={32} /></button>
      <Trophy size={80} className="text-yellow-400 mb-4 animate-bounce" />
      <h2 className="text-4xl font-bold mb-2">¡Misión Cumplida!</h2>
      <p className="text-xl text-indigo-200 mb-8">Puntaje Total: <span className="text-yellow-400 font-bold text-3xl">{score}</span></p>
      <button onClick={() => setAppState('mode_select')} className="bg-white text-indigo-900 font-bold py-3 px-8 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center gap-2"><RefreshCcw size={20} /> Volver a la Base</button>
    </div>
  );

  return (
    <div className="w-full h-screen max-h-[900px] max-w-[1200px] mx-auto bg-slate-200 p-2 md:p-4 font-sans select-none flex items-center justify-center">
      <div className="w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden relative">
        {appState === 'menu' && <MenuScreen />}
        {appState === 'avatar_select' && <AvatarSelectScreen />}
        {appState === 'mode_select' && <ModeSelectScreen />}
        {appState === 'story_mode' && <StoryModeScreen />}
        {appState === 'password_mode' && <PasswordGameScreen />}
        {appState === 'analysis_mode' && <AnalysisGameScreen />}
        {appState === 'quiz_mode' && <QuizModeScreen />}
        {appState === 'finished' && <FinishedScreen />}
      </div>
    </div>
  );
};

export default App;
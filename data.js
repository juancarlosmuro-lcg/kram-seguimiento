/* =====================================================================
   LCG · Seguimiento Comercial — Base de cuentas
   ---------------------------------------------------------------------
   Generado a partir de "Seguimiento_Comercial_KRAM.xlsx" (42 cuentas)
   más las altas posteriores hechas a mano.
   Los valores son idénticos a los del Excel original: los campos que en
   el archivo venían como "-" se conservan así y la interfaz los muestra
   como "—". No agregues datos inventados.

   Las cuentas cuya clasificación, estado, zona o industria todavía no se
   definen llevan "-" en esos campos: la herramienta las muestra como "—",
   las agrupa aparte en los resúmenes y las manda al final al ordenar.
   En cuanto tengas el dato, cámbialo aquí y todo se recalcula solo.

   Para dar de alta una cuenta nueva, copia una línea y edítala.
   El campo "id" debe ser único (minúsculas, sin acentos, con guiones);
   es la llave con la que se guarda el seguimiento en el navegador.
   ===================================================================== */

const CUENTAS_INICIALES = [
  {"id": "oleofinos", "empresa": "Oleofinos", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Carlos Visbal", "cargo": "Director de Estrategia y Finanzas", "telefono": "55 2948 6213", "correo": "carlos.visbal@oleofinos.com.mx"},
  {"id": "frutas-finas-de-tancitaro", "empresa": "Frutas Finas de Tancítaro", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Diana Laura Flores", "cargo": "CFO", "telefono": "45 2545 5348", "correo": "d.flores@fftancitaro.com"},
  {"id": "agromich", "empresa": "Agromich", "clasificacion": "A", "estado": "Michoacán", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Juan Martín Rivera", "cargo": "CEO", "telefono": "45 2525 6008", "correo": "direccion@agromich.com"},
  {"id": "alianza-team", "empresa": "Alianza Team", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Luis Carlos McNish", "cargo": "Director de Operaciones", "telefono": "44 3222 1132", "correo": "lmcnish@alianzateam.com"},
  {"id": "grupo-tron", "empresa": "Grupo TRON", "clasificacion": "AA", "estado": "Michoacán", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Gregorio Gómez González", "cargo": "CEO", "telefono": "44 3128 1799", "correo": "gregorio.gomez@saporis.mx"},
  {"id": "el-gran-chaparral", "empresa": "El Gran Chaparral", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Javier Casillas", "cargo": "Director General Adjunto", "telefono": "37 8885 3764", "correo": "jcasillas@chaparral.com.mx"},
  {"id": "imag-organics", "empresa": "IMAG Organics", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Gilberto Barranco Trejo", "cargo": "Director Comercial", "telefono": "37 8186 9479", "correo": "gbarranco@imagorganics.com"},
  {"id": "la-chicharronera", "empresa": "La Chicharronera", "clasificacion": "A", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Óscar Martin", "cargo": "CEO", "telefono": "37 8116 6000", "correo": "oscartepa@hotmail.com"},
  {"id": "grupo-delta", "empresa": "Grupo Delta", "clasificacion": "A", "estado": "Michoacán", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Efraín Bribiesca", "cargo": "Gerente Comercial", "telefono": "35 2125 3363", "correo": "efrainbr@grupodelta.com.mx"},
  {"id": "turbomaquinas", "empresa": "Turbomáquinas", "clasificacion": "AA", "estado": "Michoacán", "zona": "Occidente", "industria": "Maquinaria", "contacto": "Carlos García Arelle", "cargo": "CEO", "telefono": "35 2100 4044", "correo": "carlos.garcia@turbomaquinas.com"},
  {"id": "ducor", "empresa": "DUCOR", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Marco Cornejo", "cargo": "Director Comercial", "telefono": "33 3559 6595", "correo": "cornejo.marco@ducor.com.mx"},
  {"id": "grupo-urrea", "empresa": "Grupo URREA", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Retail", "contacto": "Alfonso Urrea", "cargo": "CEO", "telefono": "33 3440 5469", "correo": "aurrea@urrea.net"},
  {"id": "grupo-avicola-quinones", "empresa": "Grupo Avícola Quiñones", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Francisco Quiñones Sánchez", "cargo": "CEO", "telefono": "33 3156 0527", "correo": "fquinones@gaq.com.mx"},
  {"id": "esgari", "empresa": "Esgari", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Operador Logístico", "contacto": "Ernesto Donnadieu", "cargo": "CEO", "telefono": "33 3147 0625", "correo": "edonnadieuc@esgari.com.mx"},
  {"id": "productos-de-trigo", "empresa": "Productos de Trigo", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Juan Ignacio Pérez", "cargo": "Director General", "telefono": "33 1606 9483", "correo": "iperez@prodetrigo.com"},
  {"id": "grupo-vida", "empresa": "Grupo Vida", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Luis Jorge Gómez", "cargo": "Director Agroindustrial", "telefono": "33 1603 5118", "correo": "luisjo.gomez@fgfholding.com"},
  {"id": "grupo-premier-de-occidente", "empresa": "Grupo Premier de Occidente", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Diego Valencia Iriarte", "cargo": "Director Comercial", "telefono": "33 1278 5216", "correo": "dvi@gpopremier.com"},
  {"id": "tajin", "empresa": "Tajín", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Alejandra Gómez Maravel", "cargo": "Directora de Innovación y Productividad", "telefono": "33 1133 5036", "correo": "alejandra.gomez@tajin.com"},
  {"id": "natura-biofoods", "empresa": "Natura BioFoods", "clasificacion": "A", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Enrique Gómez", "cargo": "Director de Planeación Estratégica", "telefono": "33 1066 0441", "correo": "enrique.gomez@nbf.mx"},
  {"id": "limones-monica", "empresa": "Limones Mónica", "clasificacion": "A", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Sergio Cortés Domínguez", "cargo": "Dueño", "telefono": "23 2124 8756", "correo": "sergioc@limonik.mx"},
  {"id": "toyo-foods", "empresa": "Toyo Foods", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Retail", "contacto": "Kido Ishikawa Katagiri", "cargo": "Director General", "telefono": "-", "correo": "kishikawa@toyofoods.com.mx"},
  {"id": "price-shoes", "empresa": "Price Shoes", "clasificacion": "AAA", "estado": "Ciudad de México", "zona": "Metro", "industria": "Bienes de Consumo", "contacto": "Carlos Schatz", "cargo": "CEO", "telefono": "-", "correo": "cschatz@priceshoes.com"},
  {"id": "productos-de-consumo-z", "empresa": "Productos de Consumo Z", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Retail", "contacto": "Celia Martínez Fernández", "cargo": "Directora Retail", "telefono": "-", "correo": "cmartinez@pcz.com.mx"},
  {"id": "grupo-merza", "empresa": "Grupo MERZA", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Retail", "contacto": "Guillermo Valdés Vega", "cargo": "Presidente", "telefono": "-", "correo": "gvega@merza.com"},
  {"id": "super-kiosko", "empresa": "Super Kiosko", "clasificacion": "AAA", "estado": "Colima", "zona": "Occidente", "industria": "Retail", "contacto": "Fernando Velasco Márquez", "cargo": "CEO", "telefono": "-", "correo": "fvelasco@mikiosko.mx"},
  {"id": "grupo-chocolate-ibarra", "empresa": "Grupo Chocolate Ibarra", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Ernesto Gómez Ibarra", "cargo": "Presidente", "telefono": "-", "correo": "egi@grupochocolateibarra.com"},
  {"id": "verde-valle", "empresa": "Verde Valle", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Germán Rosales Wybo", "cargo": "Co-Director General", "telefono": "-", "correo": "germanrw@verdevalle.com"},
  {"id": "corporativo-fragua", "empresa": "Corporativo FRAGUA", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Retail", "contacto": "Javier Arroyo Navarro", "cargo": "CEO", "telefono": "-", "correo": "presidencia@camaradecomerciogdl.mx"},
  {"id": "ferrero", "empresa": "Ferrero", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Pietro Cornero", "cargo": "Presidente", "telefono": "-", "correo": "pietro.cornero@ferrero.com"},
  {"id": "dulces-de-la-rosa", "empresa": "Dulces de la Rosa", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Jacobo Michel", "cargo": "Subdirector General", "telefono": "-", "correo": "dirproduccion@dulcesdelarosa.com.mx"},
  {"id": "grupo-tecnaal", "empresa": "Grupo Tecnaal", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Liliana Piñeyro", "cargo": "CFO", "telefono": "-", "correo": "dirfinanzas@grupotecnaal.com.mx"},
  {"id": "sesajal", "empresa": "Sesajal", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Iñigo González", "cargo": "CEO", "telefono": "-", "correo": "inigo@sesajal.com"},
  {"id": "grupo-islo", "empresa": "Grupo Islo", "clasificacion": "AAA", "estado": "Zacatecas", "zona": "Bajío", "industria": "Agronegocio", "contacto": "Eduardo López Muñoz", "cargo": "Presidente", "telefono": "-", "correo": "eduardo.lopez@grupoislo.com"},
  {"id": "grupo-industrial-michel", "empresa": "Grupo Industrial Michel", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Antonio Michel", "cargo": "Director General", "telefono": "-", "correo": "antonio@grupoindustrialmichel.com"},
  {"id": "calkins-burke-and-zannie-de-mexico", "empresa": "Calkins Burke and Zannie de México", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Marco Antonio Zannie", "cargo": "CEO", "telefono": "-", "correo": "marcozannie@mexcorina.com"},
  {"id": "sanchez-y-martin", "empresa": "Sánchez y Martín", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Fernando Sánchez Vera", "cargo": "CEO", "telefono": "-", "correo": "fsanchez@sym.com.mx"},
  {"id": "simplot-mexico", "empresa": "Simplot México", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Luis Alberto Rodríguez Mastache", "cargo": "CEO", "telefono": "-", "correo": "luis.rodriguez@simplot.com"},
  {"id": "site-plasticos", "empresa": "SITE Plásticos", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Manufactura", "contacto": "Luis Rodrigo Villaseñor Franco", "cargo": "CEO", "telefono": "-", "correo": "rvillasenor@gpoirm.com"},
  {"id": "sunopta", "empresa": "SUNOPTA", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Brian Kocher", "cargo": "CEO", "telefono": "-", "correo": "brian.kocher@sunopta.com"},
  {"id": "trenzados-marinos-grupo-ortiz", "empresa": "Trenzados Marinos (Grupo Ortiz)", "clasificacion": "AAA", "estado": "Michoacán", "zona": "Occidente", "industria": "Manufactura", "contacto": "Javier de la Mata Medina", "cargo": "CEO", "telefono": "-", "correo": "fjavier.delamata@grupoortiz.com"},
  {"id": "vivri", "empresa": "VIVRI", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Luis de la Torre Rábago", "cargo": "Presidente", "telefono": "-", "correo": "luis@vivri.com"},
  {"id": "wendy-colchones", "empresa": "Wendy Colchones", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Manuel López Castillejos", "cargo": "CEO", "telefono": "-", "correo": "mlc@wendy.com.mx"},
  {"id": "alipec", "empresa": "Alipec", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Juan Lorenzo Delgado", "cargo": "Subdirector de Operaciones", "telefono": "33 3106 4840", "correo": "jdelgado@alipec.com"},
  {"id": "motsa-montacargas", "empresa": "Motsa Montacargas", "clasificacion": "A", "estado": "Michoacán", "zona": "Occidente", "industria": "Maquinaria", "contacto": "Fernando Torres", "cargo": "Director General", "telefono": "55 2696 3256", "correo": "fernando.t@motsa.com.mx"},
  {"id": "plastic-trends", "empresa": "Plastic Trends", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Manufactura", "contacto": "Lorenza Torres Parmet", "cargo": "CEO", "telefono": "33 1895 2069", "correo": "lorenza.parmet@plastictrends.com.mx"},
  {"id": "bansi", "empresa": "Bansí", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Servicios Financieros", "contacto": "Jorge de Jesús Montes", "cargo": "CEO", "telefono": "33 3955 9530", "correo": "jmontes@bansi.com.mx"},
  {"id": "pastelerias-marisa", "empresa": "Pastelerías Marisa", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Retail", "contacto": "Marisa Lazo", "cargo": "Director General", "telefono": "33 3156 7254", "correo": "marisa@pasteleriasmarisa.com.mx"},
  {"id": "el-cuatro", "empresa": "El Cuatro", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Alimentos", "contacto": "Rafael Ramírez", "cargo": "Director de Genética y Ganado", "telefono": "37 8786 0686", "correo": "rafaram88@hotmail.com"},
  {"id": "latin-berry-plants", "empresa": "Latin Berry Plants", "clasificacion": "AA", "estado": "Puebla", "zona": "Golfo", "industria": "Agro", "contacto": "Pablo Kersey", "cargo": "Director de Operaciones", "telefono": "22 1180 5540", "correo": "pkersey@latinberryplants.com"},
  {"id": "global-frut", "empresa": "Global Frut", "clasificacion": "A", "estado": "Michoacán", "zona": "Occidente", "industria": "Agro", "contacto": "Mario Rivas Barragán", "cargo": "CEO", "telefono": "-", "correo": "marior@globalfrut.com.mx"},
  {"id": "grupo-ginez", "empresa": "Grupo Ginez", "clasificacion": "A", "estado": "Hidalgo", "zona": "Golfo", "industria": "Químicos", "contacto": "Jahaziel Ginez Luna", "cargo": "Director General", "telefono": "-", "correo": "jginez@grupoginez.com"},
  {"id": "norjal", "empresa": "Norjal", "clasificacion": "A", "estado": "Jalisco", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Diego Ponce", "cargo": "Co-Fundador y Presidente", "telefono": "-", "correo": "d.ponce@norjal.com"},
  {"id": "agrana", "empresa": "Agrana", "clasificacion": "AA", "estado": "Michoacán", "zona": "Occidente", "industria": "Alimentos", "contacto": "Rafael Rodríguez", "cargo": "Gerente de Ventas", "telefono": "-", "correo": "rafael.rodriguez@agrana.com"},
  {"id": "hortifrut", "empresa": "Hortifrut", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Agrícola", "contacto": "Rigoberto Guerrero", "cargo": "CEO", "telefono": "-", "correo": "rguerrero@hortifrut.com"},
  {"id": "gpa", "empresa": "GPA (General de Productos para el Agua)", "clasificacion": "A", "estado": "Jalisco", "zona": "Occidente", "industria": "Material de Construcción", "contacto": "Rodrigo Orozco Flores", "cargo": "CEO", "telefono": "33 3191 0542", "correo": "rodrigoof@gpa.com.mx"},
  {"id": "pisa", "empresa": "PiSA", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Farmacéutico", "contacto": "Alejandro Troya", "cargo": "Chief Corporate Officer", "telefono": "33 2184 9976", "correo": "atroya@pisa.com.mx"},
  {"id": "fantasias-miguel", "empresa": "Fantasías Miguel", "clasificacion": "AAA", "estado": "Ciudad de México", "zona": "Metro", "industria": "Retail", "contacto": "David Litchi", "cargo": "CEO", "telefono": "55 5438 3619", "correo": "david@fantasiasmiguel.com"},
  {"id": "banco-base", "empresa": "Banco Base", "clasificacion": "AAA", "estado": "Nuevo León", "zona": "Noreste", "industria": "Servicios Financieros", "contacto": "José Ruben Rivera", "cargo": "Communications Manager", "telefono": "55 1699 9686", "correo": "-"},
  {"id": "karey-alimentos", "empresa": "Karey Alimentos", "clasificacion": "A", "estado": "Sinaloa", "zona": "Noroeste", "industria": "Bienes de Consumo", "contacto": "Raúl Reynoso", "cargo": "Director General", "telefono": "66 9145 4825", "correo": "-"},
  {"id": "mexicomm", "empresa": "Mexicomm", "clasificacion": "A", "estado": "Ciudad de México", "zona": "Metro", "industria": "Agroinsumos", "contacto": "Martha González", "cargo": "CEO", "telefono": "55 5504 5639", "correo": "-"},
  {"id": "aak-mexico", "empresa": "AAK México", "clasificacion": "AA", "estado": "Michoacán", "zona": "Occidente", "industria": "Bienes de Consumo", "contacto": "Lourdes Hernández", "cargo": "Americas Sustainability Manager", "telefono": "-", "correo": "lourdes.hernandez@aak.com"},
  {"id": "joper", "empresa": "JOPER", "clasificacion": "A", "estado": "Durango", "zona": "Noreste", "industria": "Construcción", "contacto": "Luis González", "cargo": "Gerente de Ventas", "telefono": "87 1795 9659", "correo": "-"},
  {"id": "flex", "empresa": "Flex", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Manufactura", "contacto": "Alan Peña", "cargo": "Program Management Manager", "telefono": "33 3200 6783", "correo": "alan.pena@flex.com"},
  {"id": "radial-llantas", "empresa": "Radial Llantas", "clasificacion": "AA", "estado": "Jalisco", "zona": "Occidente", "industria": "Autopartes", "contacto": "Pablo González Luna", "cargo": "Director Comercial", "telefono": "33 3578 6729", "correo": "pablo.gonzalezluna@radial.com.mx"},
  {"id": "agrogonzamex", "empresa": "Agrogonzámex", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Ignacio González", "cargo": "Director Ejecutivo", "telefono": "-", "correo": "ignacioa@agrogonzamex.com"},
  {"id": "aceros-ocotlan", "empresa": "Aceros Ocotlán", "clasificacion": "AAA", "estado": "Jalisco", "zona": "Occidente", "industria": "Acero", "contacto": "Enrique Fidel Estrada", "cargo": "CEO", "telefono": "-", "correo": "adireccion@acerosocotlan.mx"},
  {"id": "manpower", "empresa": "Manpower", "clasificacion": "AAA", "estado": "Ciudad de México", "zona": "Metro", "industria": "Servicios Corporativos", "contacto": "Aldo del Oso", "cargo": "CFO", "telefono": "55 1434 3595", "correo": "adeloso@manpower.com.mx"},
  {"id": "coliman", "empresa": "Coliman", "clasificacion": "AAA", "estado": "Colima", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Jorge Aguilar Jr.", "cargo": "CEO", "telefono": "-", "correo": "jorge.aguilar.jr@coliman.com"},
  {"id": "sicarfarms", "empresa": "SiCarFarms", "clasificacion": "AAA", "estado": "Colima", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Daniel Gudiño", "cargo": "CEO", "telefono": "-", "correo": "daniel_gudino@sicar.com.mx"},
  {"id": "tropical-organic-growers", "empresa": "Tropical Organic Growers", "clasificacion": "A", "estado": "Colima", "zona": "Occidente", "industria": "Agronegocio", "contacto": "Rolo Leyton", "cargo": "CEO", "telefono": "55 4180 5763", "correo": "rleyton@togrowers.com"},
  {"id": "grupo-bodesa", "empresa": "Grupo Bodesa", "clasificacion": "AA", "estado": "Colima", "zona": "Occidente", "industria": "Retail", "contacto": "Salvador Alanís", "cargo": "CEO", "telefono": "-", "correo": "salvador.alanis@lamarina.com.mx"}
];

/* =====================================================================
   Lista priorizada
   ---------------------------------------------------------------------
   Las cuentas que se están trabajando ahora, en el orden acordado. El
   botón "Lista priorizada" de la tabla muestra solo estas y las presenta
   en este mismo orden.

   Para cambiarla: agrega, quita o reordena los "id" de abajo. Cada uno
   debe existir en CUENTAS_INICIALES, escrito igual. Si dejas la lista
   vacía, el botón desaparece solo.

   "Kiosko" ya estaba dado de alta como "Super Kiosko" (mismo contacto,
   mismo correo): se usa esa cuenta en vez de crear una duplicada.
   ===================================================================== */

const LISTA_PRIORITARIA = [
  'pastelerias-marisa', //  1. Pastelerías Marisa
  'bansi', //  2. Bansí
  'norjal', //  3. Norjal
  'toyo-foods', //  4. Toyo Foods
  'agrana', //  5. Agrana
  'hortifrut', //  6. Hortifrut
  'productos-de-trigo', //  7. Productos de Trigo
  'gpa', //  8. GPA (General de Productos para el Agua)
  'oleofinos', //  9. Oleofinos
  'grupo-vida', // 10. Grupo Vida
  'pisa', // 11. PiSA
  'grupo-urrea', // 12. Grupo URREA
  'alianza-team', // 13. Alianza Team
  'fantasias-miguel', // 14. Fantasías Miguel
  'banco-base', // 15. Banco Base
  'karey-alimentos', // 16. Karey Alimentos
  'aak-mexico', // 17. AAK México
  'joper', // 18. JOPER
  'flex', // 19. Flex
  'radial-llantas', // 20. Radial Llantas
  'mexicomm', // 21. Mexicomm
  'tajin', // 22. Tajín
  'frutas-finas-de-tancitaro', // 23. Frutas Finas de Tancítaro
  'grupo-premier-de-occidente', // 24. Grupo Premier de Occidente
  'agrogonzamex', // 25. Agrogonzámex
  'plastic-trends', // 26. Plastic Trends
  'natura-biofoods', // 27. Natura BioFoods
  'el-gran-chaparral', // 28. El Gran Chaparral
  'el-cuatro', // 29. El Cuatro
  'alipec', // 30. Alipec
  'price-shoes', // 31. Price Shoes
  'grupo-tron', // 32. Grupo TRON
  'motsa-montacargas', // 33. Motsa Montacargas
  'limones-monica', // 34. Limones Mónica
  'latin-berry-plants', // 35. Latin Berry Plants
  'global-frut', // 36. Global Frut
  'grupo-ginez', // 37. Grupo Ginez
  'super-kiosko', // 38. Kiosko (Super Kiosko)
  'aceros-ocotlan', // 39. Aceros Ocotlán
  'manpower', // 40. Manpower
  'grupo-avicola-quinones', // 41. Grupo Avícola Quiñones
  'coliman', // 42. Coliman
  'sicarfarms', // 43. SiCarFarms
  'tropical-organic-growers', // 44. Tropical Organic Growers
  'grupo-bodesa', // 45. Grupo Bodesa
  'sesajal', // 46. Sesajal
];

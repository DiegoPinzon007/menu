// Arreglo de Platos con Categorías (Simulación de API/Base de Datos)
const menuData = [
    {
        id: 1, category: "Entradas", name: "Bruschettas Clásicas",
        description: "Pan rústico tostado con tomate fresco, ajo, albahaca y aceite de oliva extra virgen.",
        price: "$15.000",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2, category: "Entradas", name: "Calamares Fritos",
        description: "Anillos de calamar rebozados crujientes, servidos con salsa tártara de la casa.",
        price: "$10.000",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3, category: "Platos Fuertes", name: "Hamburguesa Rústica",
        description: "Doble carne, queso cheddar, tocineta crujiente, aros de cebolla y salsa BBQ.",
        price: "$15.500",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4, category: "Platos Fuertes", name: "Salmón a la Parrilla",
        description: "Filete de salmón sobre cama de espárragos asados y suave puré de papa.",
        price: "$22.000",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5, category: "Platos Fuertes", name: "Pasta Carbonara",
        description: "Tradicional pasta con panceta, queso pecorino, yema de huevo y pimienta negra.",
        price: "$16.000",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6, category: "Postres", name: "Tiramisú",
        description: "Clásico postre italiano con capas de bizcocho empapado en café y queso mascarpone.",
        price: "$7.000",
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7, category: "Postres", name: "Volcán de Chocolate",
        description: "Pastel de chocolate caliente con centro líquido, servido con helado de vainilla.",
        price: "$9.000",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 8, "category": "Bebidas", "name": "Coca-Cola",
        "description": "El clásico refresco carbonatado de cola, servido bien frío. Ideal para acompañar tus comidas.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 9,
        "category": "Bebidas",
        "name": "Limonada Natural",
        "description": "Refrescante limonada preparada al instante con limones recién exprimidos y un toque de menta.",
        "price": "$3.000",
        "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 10,
        "category": "Bebidas",
        "name": "Jugo de Naranja",
        "description": "100% natural, extraído de naranjas dulces y servido sin azúcar añadida.",
        "price": "$3.500",
        "image": "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 11,
        "category": "Bebidas",
        "name": "Té Helado de Durazno",
        "description": "Té negro frío infusionado con notas de durazno dulce y servido con mucho hielo.",
        "price": "$3.000",
        "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 12,
        "category": "Bebidas",
        "name": "Smoothie de Frutos Rojos",
        "description": "Batido cremoso de fresas, moras y frambuesas con un toque de yogurt natural.",
        "price": "$4.500",
        "image": "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 13,
        "category": "Bebidas",
        "name": "Sprite",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 23, category: "Entradas", name: "Dedos de Mozzarella",
        description: "Bastones de queso mozzarella empanizados y fritos, servidos con salsa marinara de la casa.",
        price: "$13.500",
        image: "https://images.unsplash.com/photo-1536510233921-8e5043fce771?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 27, category: "Entradas", name: "Tabla de Quesos y Carnes",
        description: "Selección de quesos madurados, jamón serrano, salami, aceitunas y nueces para compartir.",
        price: "$35.000",
        image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 29, category: "Entradas", name: "Tacos Dorados de Pollo",
        description: "Pequeños tacos fritos rellenos de pollo desmechado, bañados en crema agria y queso fresco.",
        price: "$16.500",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 30, category: "Entradas", name: "Nachos Supremos",
        description: "Totopos de maíz crujientes bañados en queso fundido, guacamole casero, pico de gallo, frijoles refritos y jalapeños.",
        price: "$18.000",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 31, category: "Entradas", name: "Croquetas de Jamón Serrano",
        description: "Suaves croquetas rellenas de bechamel cremosa y trozos de jamón serrano, fritas hasta alcanzar el dorado perfecto.",
        price: "$14.500",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 32, category: "Entradas", name: "Hummus Tradicional con Pita",
        description: "Suave puré de garbanzos con tahini, aceite de oliva virgen extra y pimentón dulce. Acompañado de pan pita caliente.",
        price: "$12.000",
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 33, category: "Entradas", name: "Alitas BBQ Glaseadas",
        description: "Alitas de pollo bañadas en nuestra salsa BBQ secreta, horneadas y luego fritas. Servidas con bastones de apio.",
        price: "$19.000",
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 34, category: "Entradas", name: "Rollitos de Primavera",
        description: "Masa de arroz crujiente rellena de vegetales frescos y fideos de cristal, acompañados de salsa agridulce.",
        price: "$11.500",
        image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 35, category: "Entradas", name: "Provoleta Asada",
        description: "Disco de queso provolone fundido a la parrilla, espolvoreado con orégano y un toque de ají molido.",
        price: "$16.000",
        image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 36, category: "Entradas", name: "Tostadas de Salmón Ahumado",
        description: "Finas láminas de salmón ahumado sobre pan de masa madre, queso crema con eneldo y alcaparras bebé.",
        price: "$21.000",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 38, category: "Entradas", name: "Ceviche de Mango y Coco",
        description: "Opción refrescante y vegana. Mango biche picado, leche de coco, cebolla roja, cilantro y zumo de lima.",
        price: "$13.000",
        image: "https://images.unsplash.com/photo-1601314002592-b8734bca6604?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 39, category: "Entradas", name: "Tequeños Venezolanos",
        description: "Dedos de masa de harina de trigo frita, rellenos de abundante queso blanco semiduro fundido. Incluye salsa de ajo.",
        price: "$12.500",
        image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 40, 
        category: "Platos Fuertes", 
        name: "Hamburguesa Triple",
        description: "Tres jugosas carnes de res, triple queso cheddar fundido, tocineta crujiente, lechuga, tomate y salsa especial de la casa.",
        price: "$28.000",
        image: "img/platosFuertes/hambuerguesaTriple.jpg" // <-- Así llamas a tu archivo local
    },
    {
        id: 41, category: "Platos Fuertes", name: "Lomo Saltado",
        description: "Trozos de lomo de res salteados al wok con cebolla morada, tomate, ají amarillo y salsa de soya. Servido con papas fritas y arroz.",
        price: "$24.000",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 42, category: "Platos Fuertes", name: "Lasagna Bolognesa",
        description: "Capas de pasta artesanal, ragú de carne de cocción lenta, salsa bechamel y abundante queso parmesano y mozzarella gratinado.",
        price: "$20.000",
        image: "https://images.unsplash.com/photo-1619895092538-128341789043?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 43, category: "Platos Fuertes", name: "Risotto de Champiñones",
        description: "Cremoso arroz arborio preparado con caldo de verduras, mezcla de setas silvestres, vino blanco y trufa negra.",
        price: "$26.000",
        image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 44, category: "Platos Fuertes", name: "Pollo a la Parmesana",
        description: "Pechuga de pollo empanizada y frita, cubierta con salsa pomodoro rústica y queso mozzarella gratinado, sobre cama de spaghetti.",
        price: "$21.500",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 45, category: "Platos Fuertes", name: "Churrasco al Carbón",
        description: "Corte de res de 300g asado a la parrilla en su punto exacto, acompañado de chimichurri casero, yuca frita y ensalada.",
        price: "$32.000",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 46, category: "Platos Fuertes", name: "Tacos al Pastor (Orden X4)",
        description: "Tradicionales tacos de cerdo marinado en achiote, asado en trompo, con piña asada, cilantro y cebolla sobre tortilla de maíz.",
        price: "$18.000",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 47, category: "Platos Fuertes", name: "Pad Thai de Camarones",
        description: "Fideos de arroz salteados con camarones tigre, huevo, tofu, brotes de soya y maní triturado en salsa de tamarindo.",
        price: "$27.000",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 48, category: "Platos Fuertes", name: "Costillas St. Louis BBQ",
        description: "Costillar de cerdo ahumado por 6 horas en leña de manzano, glaseado con nuestra salsa BBQ especial. Incluye papas a la francesa.",
        price: "$35.000",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 49, category: "Platos Fuertes", name: "Paella de Mariscos",
        description: "Tradicional arroz español con azafrán, mejillones, calamares, camarones y langostinos.",
        price: "$38.000",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 50, category: "Platos Fuertes", name: "Filet Mignon",
        description: "Medallones de lomo fino envueltos en tocino crocante, bañados en salsa de champiñones y vino tinto. Acompañado de espárragos.",
        price: "$34.000",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 51, category: "Platos Fuertes", name: "Pizza Margarita Artesanal",
        description: "Masa de fermentación lenta al horno de leña, pomodoro San Marzano, mozzarella fior di latte, albahaca fresca y aceite de oliva.",
        price: "$19.000",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 54, category: "Platos Fuertes", name: "Enchiladas Verdes",
        description: "Tres tortillas de maíz rellenas de pollo desmechado, bañadas en salsa verde de tomatillo, crema, queso fresco y cebolla.",
        price: "$17.000",
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 56, category: "Platos Fuertes", name: "Tabla de Sushi Imperial (16 bocados)",
        description: "Combinación del Chef: 8 rolls de Salmón Picante, 4 Nigiris surtidos y 4 piezas de Sashimi de atún y salmón.",
        price: "$30.000",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 57, category: "Platos Fuertes", name: "Raviolis de Espinaca y Ricotta",
        description: "Pasta rellena hecha en casa, salteada en mantequilla de salvia, tomates cherry confitados y nueces tostadas.",
        price: "$22.500",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 59, category: "Platos Fuertes", name: "Pollo al Curry Tikka Masala",
        description: "Trozos de pollo marinados en especias indias y yogur, cocinados en una cremosa salsa de tomate y curry. Servido con pan Naan.",
        price: "$24.500",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 60, category: "Platos Fuertes", name: "Entrecot a la Pimienta",
        description: "Corte de res jugoso servido con una rica reducción de crema, coñac y pimienta negra en grano. Incluye vegetales asados.",
        price: "$33.000",
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 61, category: "Postres", name: "Cheesecake de Frutos Rojos",
        description: "Cremoso pastel de queso estilo Nueva York, bañado con una reducción artesanal de fresas, moras y frambuesas.",
        price: "$12.000",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 62, category: "Postres", name: "Brownie Melcochudo con Helado",
        description: "Brownie de chocolate oscuro servido caliente, coronado con una bola de helado de vainilla y sirope de chocolate.",
        price: "$10.500",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 63, category: "Postres", name: "Panna Cotta de Vainilla",
        description: "Suave y delicado postre italiano a base de crema y vainilla en vaina, acompañado de coulis de mango.",
        price: "$9.500",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 64, category: "Postres", name: "Crepes Dulces con Nutella",
        description: "Fina masa de crepe francesa rellena de abundante Nutella, rodajas de banano y fresas frescas.",
        price: "$11.000",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 65, category: "Postres", name: "Tarta de Manzana Caliente",
        description: "Tarta rústica con manzanas caramelizadas y canela, servida tibia con crema chantilly.",
        price: "$8.500",
        image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 66, category: "Postres", name: "Mousse de Maracuyá",
        description: "Espuma ligera y refrescante de maracuyá sobre una base de galleta de mantequilla triturada.",
        price: "$7.500",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 69, category: "Postres", name: "Macarons Franceses",
        description: "Cajita de 4 delicados macarons surtidos: pistacho, frambuesa, chocolate y vainilla.",
        price: "$14.000",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 71, category: "Postres", name: "Pastel Tres Leches",
        description: "Bizcocho súper esponjoso humedecido en una mezcla de tres leches, decorado con merengue suizo.",
        price: "$8.000",
        image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 72, category: "Postres", name: "Churros con Chocolate",
        description: "Cinco churros crujientes espolvoreados con azúcar y canela, acompañados de una taza de espeso chocolate fundido.",
        price: "$10.000",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 73, category: "Postres", name: "Lemon Pie",
        description: "Base crocante con un relleno cítrico de limón, coronado con picos de merengue dorado.",
        price: "$9.500",
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 74, category: "Postres", name: "Fresas con Crema",
        description: "Clásico postre de fresas frescas picadas, mezcladas con nuestra receta especial de crema dulce.",
        price: "$7.500",
        image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 75, category: "Postres", name: "Crème Brûlée",
        description: "Crema sedosa horneada con vainilla, terminada con una capa de azúcar caramelizada crujiente.",
        price: "$13.000",
        image: "https://images.unsplash.com/photo-1506458961255-571f40df5aad?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 77, category: "Postres", name: "Basque Cheesecake",
        description: "Tarta de queso al estilo vasco, tostada por fuera y extremadamente cremosa por dentro.",
        price: "$14.500",
        image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 78, category: "Postres", name: "Red Velvet Cake",
        description: "Porción de pastel aterciopelado rojo con capas de suave glaseado de queso crema.",
        price: "$12.500",
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 80, category: "Postres", name: "Arroz con Leche",
        description: "Receta de la abuela. Arroz cocido lentamente en leche con canela, clavos y pasas rubias.",
        price: "$5.500",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 81, category: "Postres", name: "Tarta Sacher",
        description: "Famoso pastel de chocolate austriaco con una fina capa de mermelada de albaricoque y glaseado oscuro.",
        price: "$15.000",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 82, category: "Postres", name: "Fondue de Chocolate",
        description: "Tazón de chocolate fundido para compartir, servido con masmelos, fresas, banano y galletas.",
        price: "$18.000",
        image: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 83, category: "Postres", name: "Tarta de Pecanas",
        description: "Clásico postre sureño americano. Relleno dulce y pegajoso repleto de nueces pecanas tostadas.",
        price: "$13.500",
        image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 84, category: "Postres", name: "Strudel de Manzana",
        description: "Rollo de masa hojaldrada horneada rellena de manzanas especiadas, servido con helado de vainilla.",
        price: "$12.000",
        image: "https://images.unsplash.com/photo-1612203985729-70726954388c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 85, category: "Postres", name: "Bananas Foster",
        description: "Bananos salteados en mantequilla, azúcar morena y ron, flambeados y servidos sobre helado.",
        price: "$14.000",
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 86, category: "Postres", name: "Carrot Cake",
        description: "Bizcocho húmedo de zanahoria, nueces y especias, cubierto con frosting de queso crema.",
        price: "$11.000",
        image: "https://images.unsplash.com/photo-1605807646983-377bc5a76493?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 87, category: "Postres", name: "Pavlova de Frutas Frescas",
        description: "Base de merengue crujiente por fuera y suave por dentro, cubierta con crema batida y kiwi, fresa y arándanos.",
        price: "$12.500",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 88, category: "Postres", name: "Cannoli Siciliano",
        description: "Masa frita en forma de tubo, rellena de ricotta dulce con chips de chocolate y pistachos.",
        price: "$9.500",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 90, category: "Postres", name: "Sundae de Caramelo",
        description: "Copa gigante de helado de vainilla, bañada en caramelo tibio, crema batida, nueces picadas y una cereza.",
        price: "$11.500",
        image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 93, category: "Bebidas", name: "Jugo de Maracuyá",
        description: "El sabor de la fruta de la pasión, 100% natural y endulzado a tu gusto.",
        price: "$4.000",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 94, category: "Bebidas", name: "Jugo Verde Detox",
        description: "Mezcla saludable de manzana verde, apio, espinaca, pepino y un toque de jengibre.",
        price: "$6.000",
        image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 100, category: "Bebidas", name: "Copa de Vino Tinto",
        description: "Copa de nuestro vino de la casa (Cabernet Sauvignon). Notas a frutos rojos y madera.",
        price: "$12.000",
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 101, category: "Bebidas", name: "Copa de Vino Blanco",
        description: "Copa de vino Sauvignon Blanc, fresco, con alta acidez y notas cítricas.",
        price: "$12.000",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 102, category: "Bebidas", name: "Sangría (Jarra)",
        description: "Refrescante mezcla de vino tinto, frutas frescas picadas, licor de naranja y soda.",
        price: "$35.000",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 103, category: "Bebidas", name: "Mojito Clásico",
        description: "Coctel cubano preparado con ron blanco, zumo de limón, hojas de hierbabuena fresca, azúcar y soda.",
        price: "$18.000",
        image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 109, category: "Bebidas", name: "Café Americano",
        description: "Café espresso diluido en agua caliente para una bebida más suave y prolongada.",
        price: "$4.000",
        image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 114, category: "Bebidas", name: "Soda Saborizada Frutos Rojos",
        description: "Bebida refrescante a base de agua carbonatada y un rico sirope natural de fresas y moras.",
        price: "$5.000",
        image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 115, category: "Bebidas", name: "Soda Saborizada Mango Biche",
        description: "Soda efervescente con sirope agridulce de mango verde, hielo y escarchado de sal.",
        price: "$5.000",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 116, category: "Bebidas", name: "Malteada de Vainilla Clásica",
        description: "Batido espeso y cremoso de nuestro mejor helado de vainilla, coronado con crema chantilly.",
        price: "$8.500",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 119, category: "Bebidas", name: "Mocktail Sunrise (Sin Alcohol)",
        description: "Colorida y refrescante mezcla de jugo de naranja fresco y un toque de granadina.",
        price: "$7.500",
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    }
];

// NUEVO: Variables globales para controlar la paginación del menú
let currentLimit = 10;
let activeCategory = 'Entradas';

// Función para renderizar el menú dinámicamente según la pestaña seleccionada
function renderMenu(category, isLoadMore = false) {
    const menuContainer = document.getElementById('dynamic-menu-container');

    // NUEVO: Lógica para saber si estamos cambiando de pestaña o cargando más
    if (!isLoadMore) {
        // Si es una pestaña nueva, reiniciamos valores
        currentLimit = 10;
        activeCategory = category;
        menuContainer.scrollLeft = 0; // Resetear scroll al inicio
    }

    // 2. Filtramos los platos
    const filteredDishes = menuData.filter(dish => dish.category === activeCategory);
    
    // NUEVO: Cortamos el arreglo para mostrar solo hasta el límite actual
    const dishesToRender = filteredDishes.slice(0, currentLimit);

    // 3. Generamos el HTML (con la optimización de lazy loading incluida)
    let htmlContent = dishesToRender.map(dish => `
        <div class="carousel-item"> 
            <div class="card dish-card">
                <div class="card-image" style="background-color: #f5f5f5; min-height: 220px;">
                    <img src="${dish.image}" alt="${dish.name}" loading="lazy" style="width: 100%; height: 220px; object-fit: cover;">
                </div>
                <div class="card-content">
                    <span class="card-title truncate grey-text text-darken-4 font-weight-bold" title="${dish.name}"><b>${dish.name}</b></span>
                    <p class="grey-text">${dish.description}</p>
                </div>
                <div class="price-tag">
                    <span>${dish.price}</span>
                </div>
            </div>
        </div>
    `).join('');

    // NUEVO: Si aún quedan productos por mostrar en esta categoría, agregamos el botón "Ver más"
    if (filteredDishes.length > currentLimit) {
        htmlContent += `
            <div class="carousel-item" style="display: flex; align-items: center; justify-content: center;"> 
                <div class="card dish-card" style="box-shadow: none; background: transparent; justify-content: center; align-items: center; border: 2px dashed var(--brand-color); cursor: pointer;" onclick="loadMoreMenu()">
                    <div style="text-align: center; padding: 20px;">
                        <i class="material-icons brand-text" style="font-size: 3rem;">add_circle_outline</i>
                        <h5 class="brand-text">Ver más</h5>
                        <p class="grey-text">Cargar más platillos</p>
                    </div>
                </div>
            </div>
        `;
    }

    // NUEVO: Manejo inteligente de la inyección HTML para no perder el scroll
    if (isLoadMore) {
        // Si estamos cargando más, guardamos la posición del scroll antes de inyectar
        const currentScroll = menuContainer.scrollLeft;
        menuContainer.innerHTML = htmlContent;
        menuContainer.scrollLeft = currentScroll; // Restauramos la posición
        M.Tooltip.init(document.querySelectorAll('.tooltipped'));
    } else {
        // Si es pestaña nueva, hacemos la animación suave
        menuContainer.style.opacity = 0;
        setTimeout(() => {
            menuContainer.innerHTML = htmlContent;
            menuContainer.style.opacity = 1;
            menuContainer.style.transition = 'opacity 0.5s ease-in';
            M.Tooltip.init(document.querySelectorAll('.tooltipped'));
        }, 200);
    }
}

//NUEVO: Función que se ejecuta al presionar "Ver más"
function loadMoreMenu() {
    currentLimit += 10; // Aumentamos el límite de 10 en 10
    renderMenu(activeCategory, true); // Re-renderizamos indicando que es un "Cargar más"
}

document.addEventListener('DOMContentLoaded', function () {
    // ... [Tu código anterior de inicialización de Materialize] ...

    // ================= LÓGICA DEL CARRUSEL DEL MENÚ ================= //
    const menuTrack = document.getElementById('dynamic-menu-container');
    const menuPrevBtn = document.querySelector('.prev-btn-menu');
    const menuNextBtn = document.querySelector('.next-btn-menu');

    if (menuTrack && menuPrevBtn && menuNextBtn) {
        const getMenuScrollAmount = () => {
            const item = menuTrack.querySelector('.carousel-item');
            return item ? item.offsetWidth + 15 : 0; // El gap es 15px según nuestro CSS
        };

        menuNextBtn.addEventListener('click', () => {
            menuTrack.scrollLeft += getMenuScrollAmount();
        });

        menuPrevBtn.addEventListener('click', () => {
            menuTrack.scrollLeft -= getMenuScrollAmount();
        });
    }

    // ================= LÓGICA DEL CARRUSEL DE GALERÍA ================= //

});



// ================= INICIALIZACIÓN DE MATERIALIZE CUANDO CARGA EL DOM =================
document.addEventListener('DOMContentLoaded', function () {

    // Inicializar Modales y configurar el evento onOpenStart para calcular el carrito
    M.Modal.init(document.querySelectorAll('.modal'), {
        onOpenStart: function (modalElement) {
            if (modalElement.id === 'cart-modal') {
                renderCartModal();
            }
        }
    });

    
    // 3. ScrollSpy (Actualiza la URL al navegar por el sitio)
    M.ScrollSpy.init(document.querySelectorAll('.scrollspy'));


    // 5. Galería de imágenes expandibles
    M.Materialbox.init(document.querySelectorAll('.materialboxed'));

    // Renderizar la primera pestaña por defecto (Entradas) al cargar la página
    renderMenu('Entradas');

});


// ================= LÓGICA DEL CARRUSEL DE GALERÍA DE IMÁGENES =================//

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('gallery-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Función para calcular el desplazamiento
    const getScrollAmount = () => {
        const item = document.querySelector('.carousel-item');
        // Sumamos el ancho del elemento más el gap
        return item.offsetWidth + 15;
    };

    nextBtn.addEventListener('click', () => {
        track.scrollLeft += getScrollAmount();
    });

    prevBtn.addEventListener('click', () => {
        track.scrollLeft -= getScrollAmount();
    });
});

// ================= LÓGICA DEL BUSCADOR DE PRODUCTOS ================= //
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-menu');
    
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const menuContainer = document.getElementById('dynamic-menu-container');
            
            // Si el buscador está vacío, volvemos a renderizar la pestaña activa
            if (query === '') {
                const activeTab = document.querySelector('.tabs .active');
                const activeCategory = activeTab ? activeTab.textContent.trim() : 'Entradas';
                renderMenu(activeCategory);
                return;
            }

            // Filtramos en todo el arreglo menuData (por nombre o descripción)
            const filteredDishes = menuData.filter(dish => 
                dish.name.toLowerCase().includes(query) || 
                dish.description.toLowerCase().includes(query)
            );

            // Reiniciamos el scroll del carrusel
            menuContainer.scrollLeft = 0; 
            
            // Si no hay resultados
            if (filteredDishes.length === 0) {
                menuContainer.innerHTML = `
                    <div class="center-align" style="width: 100%; padding: 40px 20px;">
                        <i class="material-icons grey-text" style="font-size: 3rem;">sentiment_dissatisfied</i>
                        <h5 class="grey-text">No encontramos "${query}"</h5>
                        <p class="grey-text text-lighten-1">Intenta buscar con otra palabra.</p>
                    </div>`;
                return;
            }

            // Generamos el HTML de los resultados
            const htmlContent = filteredDishes.map(dish => `
                <div class="carousel-item"> 
                    <div class="card dish-card">
                        <div class="card-image">
                            <img src="${dish.image}" alt="${dish.name}">
                        </div>
                        <div class="card-content">
                            <span class="card-title truncate grey-text text-darken-4 font-weight-bold" title="${dish.name}"><b>${dish.name}</b></span>
                            <p class="grey-text">${dish.description}</p>
                        </div>
                        <div class="price-tag">
                                <span>${dish.price}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            // Inyectamos con una sutil transición
            menuContainer.style.opacity = 0;
            setTimeout(() => {
                menuContainer.innerHTML = htmlContent;
                menuContainer.style.opacity = 1;
                menuContainer.style.transition = 'opacity 0.4s ease-in';
            }, 150);
        });
    }
});










































// Maneja el cambio visual de botones y llama a tu función original
function changeCategory(category, element) {
    // 1. Quitar la clase 'active' de todos los botones
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // 2. Agregar la clase 'active' al botón clickeado
    element.classList.add('active');
    
    // 3. Centrar el botón clickeado en el slider (opcional, excelente UX)
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    
    // 4. Llamar a tu función existente para filtrar el menuData
    renderMenu(category);
}
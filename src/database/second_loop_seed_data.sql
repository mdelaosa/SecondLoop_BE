USE second_loop_db;

-- =====================================================
-- CATEGORIAS
-- =====================================================

INSERT INTO categorias (nombre) VALUES
('Camisetas'),
('Pantalones'),
('Zapatos'),
('Chaquetas'),
('Sudaderas'),
('Accesorios'),
('Vestidos'),
('Deporte'),
('Formal'),
('Vintage');

-- =====================================================
-- USUARIOS
-- =====================================================

INSERT INTO usuarios
(nombre, apellidos, username, email, password, rol, foto, localizacion, codigo_postal)
VALUES
('Laura','Sanchez','lauras','admin@secondloop.com','$2b$10$my3T1mzp9eUP7oo7l9ANieQXe9RLJvUnOLbJlhdiYvFW21qisfsM6','ADMINISTRADOR','http://localhost:3000/images/1797032408113-275351.jpg','Madrid','28001'),
('Carlos','Ruiz','carlosr','moderador@secondloop.com','$2b$10$my3T1mzp9eUP7oo7l9ANieQXe9RLJvUnOLbJlhdiYvFW21qisfsM6','MODERADOR','http://localhost:3000/images/1797031590298-62038.jpg','Valencia','46001'),
('Juan','Perez','juanp','juan@email.com','$2b$10$my3T1mzp9eUP7oo7l9ANieQXe9RLJvUnOLbJlhdiYvFW21qisfsM6','USUARIO','http://localhost:3000/images/1797030447814-19655.jpg','Barcelona','08001'),
('Ana','Martin','anam','ana@email.com','$2b$10$my3T1mzp9eUP7oo7l9ANieQXe9RLJvUnOLbJlhdiYvFW21qisfsM6','USUARIO','http://localhost:3000/images/1797030674857-332324.jpg','Sevilla','41001'),
('Pedro','Garcia','pedrog','pedro@email.com','$2b$10$my3T1mzp9eUP7oo7l9ANieQXe9RLJvUnOLbJlhdiYvFW21qisfsM6','USUARIO','http://localhost:3000/images/1797031381200-964602.jpg','Bilbao','48001'),
('Admin','Garcia','adming','admin@email.com','$2b$10$pmyfIPJVy02yBym02lrvEeFKKG/jRCAyplacsOFIsfYwCRHo8hsCm','ADMINISTRADOR','http://localhost:3000/images/1797032725779-104631.jpg','Madrid','28001');

-- =====================================================
-- ARTICULOS (20)
-- =====================================================

INSERT INTO articulos
(titulo, descripcion, precio, talla, genero, marca,
estado_conservacion, estado, categoria_id, vendedor_id, comprador_id,
publicado_en, vendido_en)
VALUES
('Camiseta Nike Negra','Camiseta deportiva talla M',20.00,'M','UNISEX','Nike','COMO_NUEVO','EN_REVISION',1,3,NULL,'2026-07-10 10:15:00',NULL),
('Jeans Levis 501','Vaquero clasico azul',35.00,'L','H','Levis','BUEN_ESTADO','PUBLICADO',2,4,NULL,'2026-07-24 16:40:00',NULL),
('Adidas Running','Zapatillas deportivas blancas numero 40',50.00,'UNICA','UNISEX','Adidas','NUEVO','PUBLICADO',3,3,NULL,'2026-08-08 11:20:00',NULL),
('Chaqueta Zara','Ideal para invierno',40.00,'M','H','Zara','COMO_NUEVO','PUBLICADO',4,4,NULL,'2026-08-21 18:05:00',NULL),
('Sudadera Puma','Color gris oscuro',25.00,'L','UNISEX','Puma','BUEN_ESTADO','PUBLICADO',5,5,NULL,'2026-09-05 09:50:00',NULL),

('Camiseta Vans','Color vino talla M',18.00,'M','UNISEX','Vans','BUEN_ESTADO','PUBLICADO',1,3,NULL,'2026-09-19 14:30:00',NULL),
('Pantalon Pull&Bear','Slim fit negro',22.00,'M','H','Pull&Bear','COMO_NUEVO','PUBLICADO',2,4,NULL,'2026-10-04 12:10:00',NULL),
('Converse Chuck Taylor','Clasicos negros numero 40',38.00,'UNICA','UNISEX','Converse','BUEN_ESTADO','PUBLICADO',3,3,NULL,'2026-10-18 19:00:00',NULL),
('Chaqueta Denim','Mezclilla azul vintage',30.00,'L','UNISEX','Levis','ACEPTABLE','PUBLICADO',4,4,NULL,'2026-11-03 13:25:00',NULL),
('Sudadera Champion','Oversize azul',28.00,'XL','UNISEX','Champion','COMO_NUEVO','PUBLICADO',5,5,NULL,'2026-11-16 17:45:00',NULL),

('Camiseta Adidas','Training mujer',19.00,'S','M','Adidas','NUEVO','PUBLICADO',1,3,NULL,'2026-11-28 11:00:00',NULL),
('Jeans Bershka','Skinny fit',16.00,'S','M','Bershka','BUEN_ESTADO','PUBLICADO',2,4,NULL,'2026-12-03 15:20:00',NULL),
('Nike Air Max','Seminuevos numero 40',70.00,'UNICA','UNISEX','Nike','COMO_NUEVO','PUBLICADO',3,3,NULL,'2026-12-07 18:10:00',NULL),

('North Face Rain','Impermeable negra',85.00,'XL','UNISEX','North Face','BUEN_ESTADO','VENDIDO',4,4,5,'2026-07-05 09:30:00','2026-07-20 18:00:00'),
('Sudadera Reebok','Azul marino',20.00,'M','UNISEX','Reebok','ACEPTABLE','VENDIDO',5,5,3,'2026-08-03 12:00:00','2026-08-19 16:15:00'),
('Polo Lacoste','Original verde',45.00,'M','H','Lacoste','COMO_NUEVO','VENDIDO',9,3,5,'2026-09-02 10:45:00','2026-09-22 19:30:00'),
('Vestido Mango','Rojo elegante',30.00,'S','M','Mango','BUEN_ESTADO','VENDIDO',7,4,3,'2026-10-06 14:00:00','2026-10-25 11:50:00'),
('Botines Zara','Cuero negro',42.00,'UNICA','M','Zara','COMO_NUEVO','VENDIDO',3,3,4,'2026-11-04 16:20:00','2026-11-21 13:10:00'),
('Traje Hugo Boss','Traje formal negro',90.00,'XL','H','Hugo Boss','ACEPTABLE','VENDIDO',9,4,3,'2026-11-25 11:30:00','2026-12-05 17:40:00'),

('Chaqueta Vintage 90s','Coleccion retro',25.00,'L','UNISEX','Vintage','BUEN_ESTADO','RETIRADO',10,5,NULL,'2026-11-22 10:00:00',NULL),
('Abrigo Plumón','Abrigo plumón beige',50.00,'S','M','Zara','NUEVO','PUBLICADO',4,4,NULL,'2026-12-13 11:00:00',NULL);

INSERT INTO conversaciones (articulo_id, comprador_id, vendedor_id) VALUES
(1,4,3),
(2,3,4),
(3,4,3),
(4,5,4),
(5,3,5),
(6,3,4),
(7,4,3),
(8,5,3),
(9,5,4),
(10,4,5),
(11,4,3),
(12,5,4),
(13,5,3),
(14,3,4),
(15,3,5),
(16,5,3),
(17,3,4),
(18,4,3),
(19,3,4),
(20,4,5);

INSERT INTO favoritos (usuario_id, articulo_id) VALUES
(1,2),
(1,7),
(1,12),
(1,18),

(2,1),
(2,8),
(2,15),
(2,20),

(3,4),
(3,9),
(3,16),
(3,19),

(4,3),
(4,10),
(4,13),
(4,17),

(5,5),
(5,6),
(5,11),
(5,14);

INSERT INTO fotos (imagen, articulo_id) VALUES
('http://localhost:3000/images/articulo1.jpg',1),
('http://localhost:3000/images/articulo2.jpg',2),
('http://localhost:3000/images/articulo3.jpg',3),
('http://localhost:3000/images/articulo4.jpg',4),
('http://localhost:3000/images/articulo5.jpg',5),
('http://localhost:3000/images/articulo6.jpg',6),
('http://localhost:3000/images/articulo7.jpg',7),
('http://localhost:3000/images/articulo8.jpg',8),
('http://localhost:3000/images/articulo9.jpg',9),
('http://localhost:3000/images/articulo10.jpg',10),
('http://localhost:3000/images/articulo11.jpg',11),
('http://localhost:3000/images/articulo12.jpg',12),
('http://localhost:3000/images/articulo13.jpg',13),
('http://localhost:3000/images/articulo14.jpg',14),
('http://localhost:3000/images/articulo15.jpg',15),
('http://localhost:3000/images/articulo16.jpg',16),
('http://localhost:3000/images/articulo17.jpg',17),
('http://localhost:3000/images/articulo18.jpg',18),
('http://localhost:3000/images/articulo19.jpg',19),
('http://localhost:3000/images/articulo20.jpg',20),
('http://localhost:3000/images/articulo21_1.jpg',21),
('http://localhost:3000/images/articulo21_2.jpg',21);

INSERT INTO mensajes (mensaje, conversacion_id, emisor_id) VALUES

('Hola, sigue disponible?',1,4),
('Si, aun esta disponible',1,3),

('Me interesa el articulo',2,3),
('Perfecto, sigue en venta',2,4),

('Lo puedes enviar?',3,4),
('Claro que si',3,3),

('Aceptas cambios?',4,5),
('Depende de la oferta',4,4),

('Todavia lo tienes?',5,3),
('Si, disponible',5,5),

('Precio negociable?',6,3),
('Un poco solamente',6,4),

('Lo entregas hoy?',7,4),
('Podria ser mañana',7,3),

('Me gusta bastante',8,5),
('Gracias por tu interes',8,3),

('Incluye accesorios?',9,5),
('Solo lo que aparece en fotos',9,4),

('Puedes rebajarlo?',10,4),
('Te puedo bajar 5 euros',10,5),

('Reservamelo',11,4),
('Vale, reservado',11,3),

('Que talla es?',12,5),
('Talla S',12,4),

('Tiene defectos?',13,5),
('Ninguno relevante',13,3),

('Sigue anunciado?',14,3),
('Si',14,4),

('Envias fuera de ciudad?',15,3),
('Sin problema',15,5),

('Cuando podriamos quedar?',16,5),
('El fin de semana',16,3),

('Aceptas transferencia?',17,3),
('Si acepto',17,4),

('Puedes mandar mas fotos?',18,4),
('Te las envio luego',18,3),

('Me interesa comprarlo',19,3),
('Perfecto',19,4),

('Sigue a la venta?',20,4),
('Si continua publicado',20,5);

-- INSERT INTO reportes
-- (motivo, detalle, estado, usuario_reportado_id, emisor_id, articulo_id)
-- VALUES
-- ('Spam','Publicaciones repetidas','EN_REVISION',NULL,2,1),
-- ('Contenido ofensivo','Descripcion inapropiada','EN_REVISION',NULL,3,2),
-- ('Articulo falso','No coincide con fotos','EN_REVISION',NULL,4,3),
-- ('Fraude','Posible estafa','EN_REVISION',NULL,5,4),
-- ('Spam','Duplicado','EN_REVISION',NULL,1,5);


-- INSERT INTO moderaciones
-- (accion, detalle, reporte_id, moderador_id)
-- VALUES
-- ('CIERRE_SIN_INFRACCION','Primer aviso',1,2),
-- ('REABRIR_REPORTE','Caso abierto',2,2),
-- ('RETIRAR_ARTICULO','Articulo eliminado',3,2),
-- ('REABRIR_REPORTE','Pendiente',4,2),
-- ('CIERRE_SIN_INFRACCION','Incumplimiento',5,2);

INSERT INTO reportes
(motivo, detalle, estado, usuario_reportado_id, emisor_id, articulo_id)
VALUES
('Articulo falso','No coincide con fotos','REVISADO',NULL,4,20),
('Spam','Publicaciones repetidas','EN_REVISION',NULL,2,1);

INSERT INTO moderaciones
(accion, detalle, reporte_id, moderador_id)
VALUES
('RETIRAR_ARTICULO','Articulo retirado tras revisar reporte',1,2);

INSERT INTO notificaciones
(titulo,mensaje,usuario_id)
VALUES
('Bienvenido','Gracias por registrarte',3),
('Bienvenido','Gracias por registrarte',4),
('Bienvenido','Gracias por registrarte',3),
('Bienvenido','Gracias por registrarte',4),
('Bienvenido','Gracias por registrarte',5),

('Nuevo favorito','Han guardado tu articulo',3),
('Nuevo favorito','Han guardado tu articulo',4),
('Nuevo favorito','Han guardado tu articulo',3),
('Nuevo favorito','Han guardado tu articulo',4),
('Nuevo favorito','Han guardado tu articulo',5),

('Nuevo mensaje','Has recibido un mensaje',3),
('Nuevo mensaje','Has recibido un mensaje',4),
('Nuevo mensaje','Has recibido un mensaje',3),
('Nuevo mensaje','Has recibido un mensaje',4),
('Nuevo mensaje','Has recibido un mensaje',5),

('Oferta recibida','Revisa tu articulo',3),
('Oferta recibida','Revisa tu articulo',4),
('Oferta recibida','Revisa tu articulo',3),
('Oferta recibida','Revisa tu articulo',4),
('Oferta recibida','Revisa tu articulo',5);

INSERT INTO valoraciones
(comentario,puntuacion,receptor_id,emisor_id)
VALUES
('Excelente vendedor',5.00,1,2),
('Muy amable',4.50,2,3),
('Todo correcto',4.80,3,4),
('Muy recomendable',5.00,4,5),
('Buena experiencia',4.70,5,1),

('Rapido y atento',4.90,1,3),
('Producto perfecto',5.00,2,4),
('Vendedor fiable',4.80,3,5),
('Gran experiencia',5.00,4,1),
('Todo perfecto',4.60,5,2),

('Muy buena compra',5.00,1,4),
('Repetiria',4.90,2,5),
('Excelente trato',4.80,3,1),
('Recomendado 100%',5.00,4,2),
('Muy satisfecho',4.75,5,3),

('Articulo impecable',5.00,1,5),
('Entrega rapida',4.95,2,1),
('Buen vendedor',4.60,3,2),
('Todo segun descrito',4.85,4,3),
('Compra perfecta',5.00,5,4);
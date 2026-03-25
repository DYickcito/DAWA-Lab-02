const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
  
  // --- 1. RUTA PRINCIPAL (La que ya tenías) ---
  if (req.url === "/") {
    const filePath = path.join(__dirname, "views", "home.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const data = {
        title: "Servidor con Handlebars 🚀",
        welcomeMessage: "Bienvenido al laboratorio de Node.js",
        day: new Date().toLocaleDateString("es-PE"),
        students: ["Ana", "Luis", "Pedro", "María"],
      };

      const html = template(data);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  } 
  
  // --- 2. RUTA ABOUT (Información de la clase) ---
  else if (req.url === "/about") {
    const filePath = path.join(__dirname, "views", "about.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      // Datos dinámicos para la vista about
      const data = {
        courseName: "Diseño y Desarrollo de Software",
        professor: "Carlos Mendoza",
        date: new Date().toLocaleDateString("es-PE")
      };

      const html = template(data);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  } 
  
  // --- 3. RUTA STUDENTS (Tabla de notas) ---
  else if (req.url === "/students") {
    const filePath = path.join(__dirname, "views", "students.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      // Lista de estudiantes con sus notas
      // Evaluamos directamente aquí si la nota es mayor a 15 para pasarle el booleano a Handlebars
      const studentsList = [
        { name: "Ana", grade: 18, isHighGrade: 18 > 15 },
        { name: "Luis", grade: 14, isHighGrade: 14 > 15 },
        { name: "Pedro", grade: 16, isHighGrade: 16 > 15 },
        { name: "María", grade: 11, isHighGrade: 11 > 15 }
      ];

      const html = template({ students: studentsList });

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  } 
  
  // --- 4. RUTA 404 (Página no encontrada) ---
  else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
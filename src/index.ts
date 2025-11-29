import express, { Express, Request, Response } from "express";
import { Curso, LevelCategory } from "./cursos";

const app: Express = express();
const PORT = 3000;

let cursos: Curso[] = [
	{
		id: 1,
		title: "Introducción a la Programación",
		description: "Aprende los fundamentos básicos de la programación y resolución de problemas.",
		durationHours: 20,
		level: LevelCategory.BASICO
	},
	{
		id: 2,
		title: "JavaScript Intermedio",
		description: "Profundiza en el uso de JavaScript, DOM, funciones avanzadas y manejo de eventos.",
		durationHours: 35,
		level: LevelCategory.INTERMEDIO
	},
	{
		id: 3,
		title: "Desarrollo Web con HTML y CSS",
		description: "Construye páginas web modernas desde cero utilizando HTML5 y CSS3.",
		durationHours: 25,
		level: LevelCategory.BASICO
	},
	{
		id: 4,
		title: "Backend con Node.js",
		description: "Crea servidores, APIs REST y conectividad con bases de datos usando Node.js.",
		durationHours: 40,
		level: LevelCategory.INTERMEDIO
	},
	{
		id: 5,
		title: "Bases de Datos Avanzadas",
		description: "Diseño, consultas complejas, procedimientos almacenados y optimización en SQL.",
		durationHours: 45,
		level: LevelCategory.AVANZADO
	},
	{
		id: 6,
		title: "Arquitectura de Software",
		description: "Patrones de diseño, principios SOLID y arquitecturas modernas para desarrollo escalable.",
		durationHours: 50,
		level: LevelCategory.AVANZADO
	}
]

app.use(express.json());

app.get("/curso", (req: Request, res: Response) => {
	const {
		id, title, description, durationHours, level
	} = req.query;

	const filtrar = cursos.filter(el => {
		const idFilter = id === undefined || el.id === parseInt(String(id))
		const titleFilter = title === undefined || el.title === String(title)
		const descriptionFilter = description === undefined || el.description === String(description)
		const durationHoursFilter = durationHours === undefined || el.durationHours === parseInt(String(durationHours))
		const levelFilter = level === undefined || el.level === String(level)

		return idFilter && titleFilter && descriptionFilter && durationHoursFilter && levelFilter;
	})
	res.status(200).json(filtrar)
})

app.get("/curso/:id", (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	const curso = cursos.find(el => el.id === id);

	if (curso) {
		res.status(200).json(curso)
	} else {
		res.status(404).json({ message: "Producto no existe" })
	}
})

app.post("/curso", (req: Request, res: Response) => {
	const body: Curso = req.body;
	body.id = cursos.length + 1;
	cursos.push(body);
	res.status(201).json({ body })
})

app.patch("/curso/:id", (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	const body: Partial<Curso> = req.body;
	cursos = cursos.map((el) => el.id === id ? { ...el, ...body } : el);
	res.status(204).send();
})

app.delete("/curso/:id", (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	cursos = cursos.filter(el => el.id !== id);
	res.status(204).send();
})

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`))
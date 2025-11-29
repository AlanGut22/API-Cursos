export enum LevelCategory {
	BASICO = "básico",
	INTERMEDIO = "intermedio",
	AVANZADO = "avanzado"
}

export interface Curso {
	id: number,
	title: string,
	description: string,
	durationHours: number
	level: LevelCategory
}
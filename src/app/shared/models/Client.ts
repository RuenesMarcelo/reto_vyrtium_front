import { Categoria } from "./Categorie";

export interface Client {
    _id?: string;
    nombre: string;
    apellido: string;
    emails: string[];
    direcciones: string[];
    categoria: Categoria;
}


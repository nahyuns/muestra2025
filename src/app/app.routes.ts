import { Routes } from '@angular/router';
import { Ayudaprofesional } from './ayudaprofesional/ayudaprofesional';
import { Inicio } from './inicio/inicio';
import { Estadisticas } from './estadisticas/estadisticas';
import { Testimonios } from './testimonios/testimonios';

export const routes: Routes = [
    {path: "", component: Inicio},
    {path: "inicio", component: Inicio},
    {path: "ayudaprofesional", component: Ayudaprofesional},
    {path: "estadisticas", component: Estadisticas},
    {path: "testimonios", component: Testimonios}
];

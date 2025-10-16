import { Routes } from '@angular/router';
import { Ayudaprofesional } from './ayudaprofesional/ayudaprofesional';
import { Inicio } from './inicio/inicio';
import { Seccioninformativa } from './seccioninformativa/seccioninformativa';
import { Secciondeestadisticas } from './secciondeestadisticas/secciondeestadisticas';

export const routes: Routes = [
    {path: "", component: Inicio},
    {path: "inicio", component: Inicio},
    {path: "ayudaprofesional", component: Ayudaprofesional},
    {path: "seccioninformativa", component: Seccioninformativa},
    {path: "secciondeestadisticas", component: Secciondeestadisticas},
];

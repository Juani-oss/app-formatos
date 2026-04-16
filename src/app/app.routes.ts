import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Reportes } from './features/reportes/reportes';
import { Devoluciones } from './shared/devoluciones/devoluciones';


export const routes: Routes = [
    { path: '', component: Home },
    { path: 'Devoluciones', component: Devoluciones },

];

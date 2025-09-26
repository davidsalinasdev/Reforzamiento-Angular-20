import { Routes } from '@angular/router';
// Componentes
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';

// Rutas Raiz
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'nosotros', component: About },
    { path: 'contactos', component: Contact },
    { path: 'productos', component: Products },
    // En caso de que la ruta no exista se redigira al componente Raiz
    { path: '**', redirectTo: '' },
];

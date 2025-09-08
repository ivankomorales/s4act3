# Base 4.3 — Recuperación de Información y Rutas Protegidas (Angular 18)

## Objetivo

Implementar un flujo de autenticación con consumo de API, rutas públicas/protegidas, guard y un interceptor JWT con manejo de errores.

El sistema debe:

- Permitir iniciar sesión con credenciales de demo contra una API externa.

- Guardar el token en localStorage.

- Proteger rutas con un guard (canActivate).

- Adjuntar automáticamente el token en cada petición mediante un interceptor.

- Mostrar mensajes de error si la API falla.

## Tecnologías / conceptos

- Angular 18 con Standalone Components

- Router → provideRouter(routes)

- HTTP → provideHttpClient(withInterceptors(...))

- Guard de autenticación (canActivateAuth)

- Interceptor JWT (authInterceptor)

- Nuevo control de flujo en plantillas: @if, @for

- Signals (signal) para estado de sesión (opcional)

- Manejo de errores con catchError

## Ejecución

```bash
npm install
npm start
# http://localhost:4200
```

Ir a /login y usar eve.holt@reqres.in / cityslicka.

Acceder a /dashboard (protegido). Si no hay token → redirige a /login.

## Credenciales de prueba

Se usa FakeStoreAPI
para login de ejemplo:

```
username: mor_2314
password: 83r5^_
```

## Flujo principal

- Ir a /login, ingresar credenciales y recibir un token de la API.

- El token se guarda en localStorage.

- Acceder a /dashboard (ruta protegida).

  - Si no hay token → redirige automáticamente a /login.

  - Si hay token → se muestra el dashboard con datos de prueba.

- En caso de error en la API, se muestra un mensaje al usuario.

## Servicio de Auth (fragmento)

```
@Injectable({ providedIn: 'root' })
export class AuthService {
  login(credentials: { username: string; password: string }) {
    return this.http.post<{ token: string }>(
      `https://fakestoreapi.com/auth/login`,
      credentials
    ).pipe(
      tap(res => localStorage.setItem('token', res.token))
    );
  }

  logout() { localStorage.removeItem('token'); }
  getToken(): string | null { return localStorage.getItem('token'); }
  isAuthenticated(): boolean { return !!this.getToken(); }
}
```

## Guard (fragmento)

```
export const canActivateAuth: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isAuthenticated()) return true;
  router.navigate(['/login']);
  return false;
};
```

## Interceptor (fragmento)

```
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  const isLogin = req.url.includes('/auth/login'); // no meter token al login
  const authReq = !isLogin && token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq);
};
```

## Rutas (fragmento)

```
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [canActivateAuth] },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundComponent) },
];
```

## Manejo de errores de API

En Dashboard se usa catchError para capturar errores de la API y mostrar un mensaje al usuario, en lugar de romper la aplicación.

## Repo

https://github.com/ivankomorales/s4act3

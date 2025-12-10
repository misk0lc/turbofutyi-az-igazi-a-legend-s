import { HttpInterceptorFn } from '@angular/common/http';

// HTTP Interceptor - automatikusan hozzáadja a tokent minden kéréshez
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Token lekérése localStorage-ból
  const token = localStorage.getItem('token');
  
  // Ha van token, hozzáadjuk az Authorization headerhez
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(cloned);
  }
  
  // Ha nincs token, folytatjuk a kérést módosítás nélkül
  return next(req);
};

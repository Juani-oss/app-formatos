import { inject, Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { Devolucion } from '../models/devolucion';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DevolucionService {

   private http = inject(HttpClient);

  private API_DEVOLUCION = 'https://app-veterinaria-e6ab8-default-rtdb.firebaseio.com';
  // MÉTODO GET - LEER TODOS
    getComentarios():Observable<Devolucion[]>{
      return this.http.get<{[key:string]:Devolucion}>(`${this.API_DEVOLUCION}/devolucion.json`).pipe(
        map(respuesta =>{
          if(!respuesta){
            return [];
          }
          return Object.keys(respuesta).map(id =>{
            const DevolucionConId = { ...respuesta[id], id:id};
            return DevolucionConId;
          })
        })
      );
    }


  // MÉTODO GET - BUSCAR POR CAMPO
 /* getDevolucionesPor(campo: keyof Devolucion, valor: string): Observable<Devolucion[]> {
    const q = query(this.col, where(campo as string, '==', valor));
    return from(getDocs(q)).pipe(
      map(snapshot =>
        snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Devolucion))
      )
    );
  }*/

  // MÉTODO POST - GUARDAR
 postDevolucion(comentario: Devolucion):Observable<Devolucion>{
  return this.http.post<Devolucion>(`${this.API_DEVOLUCION}/devolucion.json`, comentario);
}

  // MÉTODO PUT - ACTUALIZAR
  putComentarios(id: string, devolucion: Devolucion): Observable<Devolucion> {
  return this.http.put<Devolucion>(`${this.API_DEVOLUCION}/devolucion/${id}.json`, devolucion);
}

  // MÉTODO DELETE - ELIMINAR
  deleteDevolucion(id: string): Observable<void> {
    const ref = doc(db, 'devoluciones', id);
    return from(deleteDoc(ref));
  }
}

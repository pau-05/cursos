import { inject, Injectable } from "@angular/core";
import { Curso } from "../models/curso";
import { MapaProgreso } from "../models/mapa-progreso";
import { BehaviorSubject, combineLatest, map, Observable, tap, timer } from "rxjs";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' }) // una única instancia compartida por toda la app
export class CursosService {
    //Clave para el localStorage
    private readonly CLAVE_FAV = 'cursos.favoritos';
    private readonly CLAVE_PROG = 'cursos.progreso';

    private http = inject(HttpClient);

    private _cursos = new BehaviorSubject<Curso[]>([]);
    cursos$ = this._cursos.asObservable();
    private _filtros = new BehaviorSubject<{ texto: string; categoria: string }>({ texto: '', categoria: '' });
    private _favoritos = new BehaviorSubject<number[]>(this.cargar(this.CLAVE_FAV, [])); // ids, desde localStorage
    private _progreso = new BehaviorSubject<MapaProgreso>(this.cargar(this.CLAVE_PROG, {}));
    progreso$ = this._progreso.asObservable();

    constructor() {
        // Cada vez que _favoritos emita un valor nuevo, se guarda
        this._favoritos.subscribe(lista =>
            localStorage.setItem(this.CLAVE_FAV, JSON.stringify(lista))
        );

        // Cada vez que _progreso emita un valor nuevo, se guarda
        this._progreso.subscribe(lista =>
            localStorage.setItem(this.CLAVE_PROG, JSON.stringify(lista))
        )

        //Cargo nada más iniciar
        this.cargarCursos();
    }

    //Trae los cursos desde el JSON
    cargarCursos() {
        this.http.get<Curso[]>('assets/data/cursos.json')
            .subscribe(lista => this._cursos.next(lista));
    }

    //Fija el progreso (0-100) de un curso
    setProgreso(id: number, valor: number): Observable<boolean> {
        const anterior = this._progreso.value;
        const limitado = Math.min(100, Math.max(0, Math.round(valor)));
        this._progreso.next({ ...this._progreso.value, [id]: limitado }); //actualizo YA (optimista)
        //simulo el servidor: tarda 1 segundo y falla el 20 % de las veces
        return timer(1000).pipe(                                // simula el servidor
            map(() => Math.random() >= 0.2),                    // true = éxito (80 %)
            tap(exito => { if (!exito) this._progreso.next(anterior); })  // rollback
        );
    }

    //Función para agregar/quitar cursos de la lista
    alternar(id: number) {
        const actual = this._favoritos.value; // .value = lectura síncrona del valor guardado
        const existe = actual.some(c => c === id);
        // next() emite la lista nueva a todos los suscriptores (sin mutar la anterior)
        this._favoritos.next(
            existe ? actual.filter(c => c !== id) : [...actual, id]
        );
    }

    // Genérico (<T>): sirve igual para favoritos que para el progreso
    private cargar<T>(clave: string, porDefecto: T): T {
        try {
            const guardado = localStorage.getItem(clave);
            return guardado ? (JSON.parse(guardado) as T) : porDefecto;
        } catch {
            return porDefecto;                // JSON corrupto: empezamos de cero
        }
    }

    //Variable donde se cargarán los cursos filtrados
    cursosFiltrados$ = combineLatest([this._cursos, this._filtros]).pipe(
        map(([cursos, f]) => {
            const texto = f.texto.trim().toLowerCase();
            return cursos.filter(c =>
                (c.titulo.toLowerCase().includes(texto) || c.descripcion.toLowerCase().includes(texto)) &&   // '' está incluido en cualquier texto, así que sin búsqueda pasan todas
                (f.categoria === '' || c.categoria === f.categoria)         // '' significa "todas las categorías"
            );
        })
    );

    //Variable con las estadísticas
    estadisticas$ = combineLatest([this._cursos, this._favoritos, this._progreso]).pipe(
        map(([cursos, favoritos, progreso]) => ({
            total: cursos.length,
            favoritos: cursos.filter(c => favoritos.includes(c.id)).length,
            completados: cursos.filter(c => progreso[c.id] === 100).length,
            progresoMedio: cursos.length
                ? cursos.reduce((acc, c) => acc + (progreso[c.id] ?? 0), 0) / cursos.length
                : 0
        }))
    );

    // Los componentes llaman a esto; solo el servicio hace next()
    setFiltros(texto: string, categoria: string) {
        this._filtros.next({ texto, categoria });
    }
}

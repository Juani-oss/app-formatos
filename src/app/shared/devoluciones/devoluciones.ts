import { Component, AfterViewInit, OnDestroy, ViewEncapsulation, inject } from '@angular/core';
import { DevolucionService } from '../../services/devolucion-service';
import { Devolucion, Equipo } from '../../models/devolucion';

@Component({
  selector: 'app-devoluciones',
  imports: [],
  templateUrl: './devoluciones.html',
  styleUrl: './devoluciones.css',
  encapsulation: ViewEncapsulation.None,
})
export class Devoluciones implements AfterViewInit, OnDestroy {

  private devolucionService = inject(DevolucionService);
  docId: string = '';

  // --- MODAL GUARDAR ---
  modalGuardarVisible = false;
  nroReferencia = '';

  abrirModal(): void {
    this.modalGuardarVisible = true;
  }

  cerrarModalGuardar(): void {
    this.modalGuardarVisible = false;
    this.nroReferencia = '';
  }

  confirmarGuardar(): void {
    if (!this.nroReferencia.trim()) {
      alert('Ingrese un número de referencia antes de guardar.');
      return;
    }
    const datos = this.obtenerDatosFormulario();
    datos.nroReferencia = this.nroReferencia.trim();

    this.devolucionService.postDevolucion(datos).subscribe({
      next: () => {
        console.log('Guardado con referencia:', datos.nroReferencia);
        this.cerrarModalGuardar();
        document.title = 'FOR_BOD_01_SOLICITUD_DEVOLUCION_BODEGA';
        window.print();
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Error al guardar el formulario. Revisa la consola.');
      }
    });
  }

  // --- MODAL BUSCAR ---
  modalBuscarVisible = false;
  campoBusqueda = '';
  resultados: Devolucion[] = [];

  abrirModalBuscar(): void {
    this.modalBuscarVisible = true;
    this.campoBusqueda = '';
    this.resultados = [];
  }

  cerrarModalBuscar(): void {
    this.modalBuscarVisible = false;
    this.campoBusqueda = '';
    this.resultados = [];
  }

  buscarRegistro(): void {
    if (!this.campoBusqueda.trim()) {
      alert('Ingrese un valor para buscar.');
      return;
    }
    this.devolucionService.getComentarios().subscribe({
      next: (registros) => {
        this.resultados = registros.filter(r =>
          r.nroReferencia?.toLowerCase().includes(this.campoBusqueda.trim().toLowerCase())
        );
        if (this.resultados.length === 0) {
          alert('No se encontraron registros.');
        }
      },
      error: (err) => {
        console.error('Error al buscar:', err);
        alert('Error al buscar. Revisa la consola.');
      }
    });
  }

  seleccionarRegistro(dev: Devolucion): void {
    this.docId = dev.id!;
    this.nroReferencia = dev.nroReferencia ?? '';
    this.cargarEnFormulario(dev);
    this.cerrarModalBuscar();
  }

  private cargarEnFormulario(dev: Devolucion): void {
    const radio = document.querySelector<HTMLInputElement>(`input[name="tipoFormulario"][value="${dev.tipo}"]`);
    if (radio) radio.checked = true;

    const setVal = (id: string, val: string) => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      if (el) el.value = val ?? '';
    };

    setVal('inputFecha', dev.fecha);
    setVal('inputSolicitado', dev.solicitadoPor);
    setVal('inputAutorizado', dev.autorizadoPor);
    setVal('inputDepartamento', dev.departamento);

    const obs = document.getElementById('observaciones') as HTMLTextAreaElement | null;
    if (obs) { obs.value = dev.observaciones ?? ''; this.autoResize(obs); }

    const tbody = document.getElementById('equiposTableBody') as HTMLTableSectionElement | null;
    if (tbody && dev.equipos?.length) {
      tbody.innerHTML = '';
      dev.equipos.forEach(eq => {
        const vals = [eq.cantidad, eq.codigoNaf, eq.descripcion, eq.marca, eq.modelo, eq.serie, eq.nroPedido, eq.destino, eq.tecnico];
        const row = document.createElement('tr');
        row.innerHTML = vals.map(v => `<td><textarea oninput="autoResize(this)">${v}</textarea></td>`).join('') +
          `<td class="col-btn"><button class="btn-remove-row" onclick="eliminarFila(this)">✕</button></td>`;
        tbody.appendChild(row);
      });
    }
  }

  private beforePrintHandler = () => {
    document.querySelectorAll<HTMLTextAreaElement>('textarea')
      .forEach(el => this.autoResize(el));
  };

  ngAfterViewInit(): void {
    this.inicializarTabla();
    window.addEventListener('beforeprint', this.beforePrintHandler);
    // Exponer al window para los onclick/oninput de las filas dinámicas
    (window as any).autoResize = (el: HTMLTextAreaElement) => this.autoResize(el);
    (window as any).eliminarFila = (btn: HTMLButtonElement) => this.eliminarFila(btn);
    (window as any).agregarFila = () => this.agregarFila();
  }

  ngOnDestroy(): void {
    window.removeEventListener('beforeprint', this.beforePrintHandler);
  }

  autoResize(el: HTMLTextAreaElement): void {
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }

  private inicializarTabla(): void {
    for (let i = 0; i < 8; i++) {
      this.agregarFilaSinBoton();
    }
  }

  private agregarFilaSinBoton(): void {
    const tbody = document.getElementById('equiposTableBody') as HTMLTableSectionElement | null;
    if (!tbody) return;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td><textarea oninput="autoResize(this)"></textarea></td>
      <td class="col-btn"><button class="btn-remove-row" onclick="eliminarFila(this)">✕</button></td>
    `;
    tbody.appendChild(row);
  }

  agregarFila(): void {
    this.agregarFilaSinBoton();
  }

  private eliminarFila(btn: HTMLButtonElement): void {
    const tbody = document.getElementById('equiposTableBody') as HTMLTableSectionElement | null;
    if (!tbody) return;

    if (tbody.rows.length > 1) {
      btn.closest('tr')?.remove();
    } else {
      alert('Debe mantener al menos una fila.');
    }
  }

  limpiarTodo(): void {
    if (!confirm('¿Está seguro de limpiar todo el formulario?')) return;

    document.querySelectorAll<HTMLInputElement>('input[type="text"], input[type="date"]')
      .forEach(el => { el.value = ''; });

    document.querySelectorAll<HTMLInputElement>('input[type="radio"]')
      .forEach(el => { el.checked = false; });

    document.querySelectorAll<HTMLTextAreaElement>('textarea')
      .forEach(el => { el.value = ''; this.autoResize(el); });

    const tbody = document.getElementById('equiposTableBody') as HTMLTableSectionElement | null;
    if (tbody) {
      tbody.innerHTML = '';
      for (let i = 0; i < 8; i++) {
        this.agregarFilaSinBoton();
      }
    }
  }

  obtenerDatosFormulario(): Devolucion {
    const tipo = (document.querySelector<HTMLInputElement>('input[name="tipoFormulario"]:checked')?.value ?? '') as Devolucion['tipo'];
    const fecha         = document.getElementById('inputFecha')        as HTMLInputElement;
    const solicitadoPor = document.getElementById('inputSolicitado')   as HTMLInputElement;
    const autorizadoPor = document.getElementById('inputAutorizado')   as HTMLInputElement;
    const departamento  = document.getElementById('inputDepartamento') as HTMLInputElement;
    const observaciones = document.getElementById('observaciones')     as HTMLTextAreaElement;

    const filas = document.querySelectorAll<HTMLTableRowElement>('#equiposTableBody tr');
    const equipos: Equipo[] = Array.from(filas).map(fila => {
      const celdas = fila.querySelectorAll<HTMLTextAreaElement>('textarea');
      return {
        cantidad:    celdas[0]?.value ?? '',
        codigoNaf:   celdas[1]?.value ?? '',
        descripcion: celdas[2]?.value ?? '',
        marca:       celdas[3]?.value ?? '',
        modelo:      celdas[4]?.value ?? '',
        serie:       celdas[5]?.value ?? '',
        nroPedido:   celdas[6]?.value ?? '',
        destino:     celdas[7]?.value ?? '',
        tecnico:     celdas[8]?.value ?? '',
      };
    }).filter(e => Object.values(e).some(v => v.trim() !== ''));

    return {
      tipo,
      fecha:         fecha?.value         ?? '',
      solicitadoPor: solicitadoPor?.value  ?? '',
      autorizadoPor: autorizadoPor?.value  ?? '',
      departamento:  departamento?.value   ?? '',
      observaciones: observaciones?.value  ?? '',
      equipos,
    };
  }

  
  actualizar(): void {
    if (!this.docId) {
      alert('No hay un registro cargado para actualizar.');
      return;
    }
    const datos = this.obtenerDatosFormulario();
    datos.nroReferencia = this.nroReferencia;

    this.devolucionService.putComentarios(this.docId, datos).subscribe({
      next: () => {
        console.log('Actualizado correctamente');
        alert('Registro actualizado correctamente.');
      },
      error: (err) => {
        console.error('Error al actualizar:', err);
        alert('Error al actualizar el formulario. Revisa la consola.');
      }
    });
  }

  guardar(): void {
    const datos = this.obtenerDatosFormulario();

    this.devolucionService.postDevolucion(datos).subscribe({
      next: () => {
        console.log('Guardado correctamente');
        document.title = 'FOR_BOD_01_SOLICITUD_DEVOLUCION_BODEGA';
        window.print();
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Error al guardar el formulario. Revisa la consola.');
      }
    });
  }
}

import { Component, ViewChild } from '@angular/core';
import { IonModal } from '@ionic/angular';
import { ITunes } from '../services/i-tunes';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  bolsos: any[] = [];
  bolsosFiltrados: any[] = [];

  bolsoSeleccionado: any = null;

  carrito: any[] = [];
  favoritos: any[] = [];

  cantidadCarrito = 0;
  total = 0;

  mostrarDescripcion = false;
  textoBusqueda = '';

  @ViewChild('modalDetalle')
  modal!: IonModal;

  @ViewChild('modalCarrito')
  modalCarrito!: IonModal;

  constructor(private apiService: ITunes) {}

  ngOnInit() {
    this.cargarBolsos();
  }

  cargarBolsos() {

    this.apiService.getBolsos().subscribe((data: any) => {

      this.bolsos = data.products;

      this.bolsosFiltrados = [...this.bolsos];

    });

  }

  buscar(event: any) {

    const valor = event.target.value.toLowerCase();

    this.bolsosFiltrados = this.bolsos.filter(
      item => item.title.toLowerCase().includes(valor)
    );

  }

  verDetalle(item: any) {

    this.bolsoSeleccionado = item;

    this.mostrarDescripcion = false;

    this.modal.present();

  }

  cerrarModal() {

    this.modal.dismiss();

  }

  toggleDescripcion() {

    this.mostrarDescripcion = !this.mostrarDescripcion;

  }

  agregarCarrito(producto: any) {

    this.carrito.push(producto);

    this.cantidadCarrito = this.carrito.length;

    this.total += producto.price;

    alert('🛍 Producto agregado al carrito');

  }

  agregarFavorito(producto: any) {

    if (!this.favoritos.includes(producto)) {

      this.favoritos.push(producto);

      alert('❤️ Agregado a favoritos');

    }

  }

  abrirCarrito() {

    this.modalCarrito.present();

  }

  cerrarCarrito() {

    this.modalCarrito.dismiss();

  }

  eliminarProducto(index: number) {

    this.total -= this.carrito[index].price;

    this.carrito.splice(index, 1);

    this.cantidadCarrito = this.carrito.length;

  }

  finalizarCompra() {

    alert(
      '💖 Gracias por tu compra\n\nTotal: $' +
      (this.total * 4500).toLocaleString('es-CO') +
      ' COP'
    );

    this.carrito = [];
    this.cantidadCarrito = 0;
    this.total = 0;

    this.cerrarCarrito();

  }

}
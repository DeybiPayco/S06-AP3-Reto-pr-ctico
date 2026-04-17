import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-comentarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comentarios.component.html',
  styleUrls: ['./comentarios.component.css']
})
export class ComentariosComponent implements OnInit {

  comentarios: any[] = [];

  nuevoComentario = {
    name: '',
    body: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarComentarios();
  }

  cargarComentarios() {
    this.api.getComentarios().subscribe(res => {
      this.comentarios = res;
    });
  }

  enviarComentario() {

    const comentario = {
      name: this.nuevoComentario.name,
      body: this.nuevoComentario.body,
      date: new Date().toLocaleString()
    };

    this.api.addComentario(comentario).subscribe(res => {

      this.comentarios.unshift(res);

      alert('Comentario enviado');

      this.nuevoComentario = {
        name: '',
        body: ''
      };
    });
  }
}
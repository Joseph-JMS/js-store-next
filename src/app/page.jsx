"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container my-5 fade-in">
      <div className="text-center mb-5">
        <h1 className="display-4 text-accent">Bienvenido a JS Store</h1>
        <p className="lead text-secondary-light">
          Compra, vende e intercambia productos y servicios dentro de la comunidad universitaria
        </p>
        <Link href="/products" className="btn btn-success btn-lg mt-3">
          Ver Productos
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="p-3 text-center shadow-sm hover-effect bg-dark-theme border border-success rounded-3">
            <h5>Libros</h5>
            <p>Compra y vende libros de tus cursos.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-3 text-center shadow-sm hover-effect bg-dark-theme border border-success rounded-3">
            <h5 >Accesorios</h5>
            <p>Encuentra accesorios útiles y gadgets.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-3 text-center shadow-sm hover-effect bg-dark-theme border border-success rounded-3">
            <h5>Servicios</h5>
            <p>Ofrece o solicita servicios entre estudiantes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
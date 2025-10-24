const productos = [
    {
      nombre: "Consola de Xbox 360",
      descripcion: "Clásica y versátil, pensada para revivir los mejores títulos y entretenimiento en alta definición.",
      precio: 2500,
      imagen: "img1.webp"
    },
    {
      nombre: "Consola Xbos One S",
      descripcion: "Modelo compacto y elegante, ideal para juegos en Full HD y streaming en 4K",
      precio: 3500,
      imagen: "img2.webp"
    },
    {
      nombre: "Consola Xbox Series S 512gb blanco",
      descripcion: "Consola ligera y moderna, perfecta para disfrutar de juegos fluidos en HD y streaming en 4K.",
      precio: 8899,
      imagen: "img3.webp"
    },
    {
      nombre: "Consola series X 1Tb Negra",
      descripcion: "Máximo rendimiento y potencia en un diseño sobrio, ideal para juegos en 4K y experiencias envolventes.",
      precio: 12597,
      imagen: "img4.webp"
    }
  ]; 
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;
  
  
  
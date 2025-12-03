
// Gestión de Categorías (RF1)

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("categoriaForm");
  const nombreInput = document.getElementById("nombreCategoria");
  const idInput = document.getElementById("categoriaId");
  const tablaBody = document.getElementById("tablaCategorias");

  if (form) {
    mostrarCategorias();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = nombreInput.value.trim();

      if (nombre === "") {
        alert("El nombre es obligatorio");
        return;
      }

      let categorias = JSON.parse(localStorage.getItem("categorias")) || [];

      // Validar nombre único
      const existe = categorias.some(
        (cat) =>
          cat.nombre.toLowerCase() === nombre.toLowerCase() &&
          cat.id != idInput.value
      );
      if (existe) {
        alert("Ya existe una categoría con ese nombre");
        return;
      }

      if (idInput.value) {
        // Editar
        categorias = categorias.map((cat) =>
          cat.id == idInput.value ? { ...cat, nombre } : cat
        );
        alert("Categoría actualizada correctamente ");
      } else {
        // Crear nueva
        const nuevaCategoria = {
          id: Date.now(),
          nombre,
        };
        categorias.push(nuevaCategoria);
        alert("Categoría agregada correctamente ");
      }

      localStorage.setItem("categorias", JSON.stringify(categorias));
      form.reset();
      idInput.value = "";
      mostrarCategorias();
    });
  }

  // Mostrar en tabla
  function mostrarCategorias() {
    if (!tablaBody) return;
    const categorias = JSON.parse(localStorage.getItem("categorias")) || [];
    tablaBody.innerHTML = "";

    if (categorias.length === 0) {
      tablaBody.innerHTML =
        "<tr><td colspan='3'>No hay categorías registradas</td></tr>";
      return;
    }

    categorias.forEach((cat) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${cat.id}</td>
        <td>${cat.nombre}</td>
        <td>
          <button class="btn-edit" onclick="editarCategoria(${cat.id})">Editar</button>
          <button class="btn-delete" onclick="eliminarCategoria(${cat.id})">Eliminar</button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });
  }

  // Hacer visibles las funciones en global
  window.editarCategoria = (id) => {
    const categorias = JSON.parse(localStorage.getItem("categorias")) || [];
    const cat = categorias.find((c) => c.id === id);
    if (cat) {
      idInput.value = cat.id;
      nombreInput.value = cat.nombre;
      nombreInput.focus();
    }
  };

  window.eliminarCategoria = (id) => {
    if (confirm("¿Seguro que deseas eliminar esta categoría?")) {
      let categorias = JSON.parse(localStorage.getItem("categorias")) || [];
      categorias = categorias.filter((cat) => cat.id !== id);
      localStorage.setItem("categorias", JSON.stringify(categorias));
      mostrarCategorias();
    }
  };
});


// Gestión de Productos (RF2)

document.addEventListener("DOMContentLoaded", () => {
  const formProd = document.getElementById("productoForm");
  const tablaProd = document.getElementById("tablaProductos");

  if (formProd) {
    const idProd = document.getElementById("productoId");
    const nombreProd = document.getElementById("nombreProducto");
    const descProd = document.getElementById("descripcionProducto");
    const catProd = document.getElementById("categoriaProducto");
    const costoProd = document.getElementById("costoProducto");
    const precioProd = document.getElementById("precioProducto");
    const etiquetaProd = document.getElementById("etiquetaProducto");
    const estadoProd = document.getElementById("estadoProducto");
    const imgProd = document.getElementById("imagenProducto");

    cargarCategorias();
    mostrarProductos();

    formProd.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = nombreProd.value.trim();
      const descripcion = descProd.value.trim();
      const categoria = catProd.value;
      const costo = parseFloat(costoProd.value);
      const precio = parseFloat(precioProd.value);
      const etiqueta = etiquetaProd.value;
      const estado = estadoProd.value;
      const imagen = imgProd.value.trim();

      if (!nombre || !descripcion || !categoria || !imagen) {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
      }

      if (precio <= costo) {
        alert("El precio debe ser mayor que el costo.");
        return;
      }

      let productos = JSON.parse(localStorage.getItem("productos")) || [];

      // Validar nombre único
      const existe = productos.some(
        (p) => p.nombre.toLowerCase() === nombre.toLowerCase() && p.id != idProd.value
      );
      if (existe) {
        alert("Ya existe un producto con ese nombre.");
        return;
      }

      if (idProd.value) {
        // Editar
        productos = productos.map((p) =>
          p.id == idProd.value
            ? {
                ...p,
                nombre,
                descripcion,
                categoria,
                costo,
                precio,
                etiqueta,
                estado,
                imagen,
                fecha: new Date().toISOString().split("T")[0],
              }
            : p
        );
        alert("Producto actualizado ");
      } else {
        // Crear nuevo
        const nuevo = {
          id: Date.now(),
          nombre,
          descripcion,
          categoria,
          costo,
          precio,
          etiqueta,
          estado,
          imagen,
          fecha: new Date().toISOString().split("T")[0],
        };
        productos.push(nuevo);
        alert("Producto agregado ");
      }

      localStorage.setItem("productos", JSON.stringify(productos));
      formProd.reset();
      idProd.value = "";
      mostrarProductos();
    });

    // Cargar categorías disponibles
    function cargarCategorias() {
      const categorias = JSON.parse(localStorage.getItem("categorias")) || [];
      catProd.innerHTML = "";
      if (categorias.length === 0) {
        const option = document.createElement("option");
        option.textContent = "No hay categorías registradas";
        option.disabled = true;
        catProd.appendChild(option);
        return;
      }
      categorias.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat.nombre;
        option.textContent = cat.nombre;
        catProd.appendChild(option);
      });
    }

    // Mostrar tabla de productos
    function mostrarProductos() {
      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      tablaProd.innerHTML = "";

      if (productos.length === 0) {
        tablaProd.innerHTML =
          "<tr><td colspan='6'>No hay productos registrados</td></tr>";
        return;
      }

      productos.forEach((p) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${p.id}</td>
          <td>${p.nombre}</td>
          <td>${p.categoria}</td>
          <td>$${p.precio.toFixed(2)}</td>
          <td>${p.estado}</td>
          <td>${p.fecha || "—"}</td>
          <td>
            <button class="btn-edit" onclick="editarProducto(${p.id})">Editar</button>
            <button class="btn-delete" onclick="eliminarProducto(${p.id})">Eliminar</button>
          </td>
        `;
        tablaProd.appendChild(fila);
      });
    }

    // Funciones globales
    window.editarProducto = (id) => {
      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      const p = productos.find((x) => x.id === id);
      if (p) {
        idProd.value = p.id;
        nombreProd.value = p.nombre;
        descProd.value = p.descripcion;
        catProd.value = p.categoria;
        costoProd.value = p.costo;
        precioProd.value = p.precio;
        etiquetaProd.value = p.etiqueta;
        estadoProd.value = p.estado;
        imgProd.value = p.imagen;
        nombreProd.focus();
      }
    };

    window.eliminarProducto = (id) => {
      if (confirm("¿Eliminar este producto?")) {
        let productos = JSON.parse(localStorage.getItem("productos")) || [];
        productos = productos.filter((p) => p.id !== id);
        localStorage.setItem("productos", JSON.stringify(productos));
        mostrarProductos();
      }
    };
  }
});



// Gestión del Carrito (RF3)

document.addEventListener("DOMContentLoaded", () => {
  const formCarrito = document.getElementById("carritoForm");
  const selectProducto = document.getElementById("productoCarrito");
  const inputCantidad = document.getElementById("cantidadCarrito");
  const tablaCarrito = document.getElementById("tablaCarrito");
  const totalCarrito = document.getElementById("totalCarrito");
  const btnVaciar = document.getElementById("vaciarCarrito");
  const btnConfirmar = document.getElementById("confirmarCompra");
  const btnCancelar = document.getElementById("cancelarCompra");


  if (formCarrito) {
    cargarProductos();
    mostrarCarrito();

    formCarrito.addEventListener("submit", (e) => {
      e.preventDefault();
      const productoSeleccionado = selectProducto.value;
      const cantidad = parseInt(inputCantidad.value);

      if (!productoSeleccionado || cantidad < 1) {
        alert("Selecciona un producto y una cantidad válida.");
        return;
      }

      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      const producto = productos.find((p) => p.nombre === productoSeleccionado);
      if (!producto) {
        alert("Producto no encontrado.");
        return;
      }

      let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      const existente = carrito.find((item) => item.id === producto.id);

      if (existente) {
        existente.cantidad += cantidad;
        existente.subtotal = existente.cantidad * existente.precio;
      } else {
        carrito.push({
          id: producto.id,
          nombre: producto.nombre,
          cantidad,
          precio: producto.precio,
          subtotal: cantidad * producto.precio,
          fecha: new Date().toISOString().split("T")[0],
        });
      }

      localStorage.setItem("carrito", JSON.stringify(carrito));
      mostrarCarrito();
      alert("Producto agregado al carrito ");
      formCarrito.reset();
      inputCantidad.value = 1;
    });

    // Vaciar carrito
    btnVaciar.addEventListener("click", () => {
      if (confirm("¿Deseas vaciar el carrito?")) {
        localStorage.removeItem("carrito");
        mostrarCarrito();
      }
    });

    // Confirmar compra
    btnConfirmar.addEventListener("click", () => {
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
      }

// Cancelar compra
btnCancelar.addEventListener("click", () => {
  if (confirm("¿Seguro que deseas cancelar la compra? Esto vaciará el carrito.")) {
    localStorage.removeItem("carrito");
    mostrarCarrito();
    alert("Compra cancelada ");
  }
});


      alert("Compra confirmada . ¡Gracias por tu apoyo al planeta!");
      



// Guardar ventas en historial para reportes
let historial = JSON.parse(localStorage.getItem("carritoHistorial")) || [];
carrito.forEach((item) => {
  const producto = JSON.parse(localStorage.getItem("productos")).find(
    (p) => p.id === item.id
  );
  if (producto) {
    historial.push({
      nombre: item.nombre,
      cantidad: item.cantidad,
      precio: item.precio,
      costo: producto.costo,
      fecha: new Date().toISOString(),
    });
  }
});
localStorage.setItem("carritoHistorial", JSON.stringify(historial));





      localStorage.removeItem("carrito");
      mostrarCarrito();





      
    });

    // Mostrar productos guardados en select
    function cargarProductos() {
      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      selectProducto.innerHTML = "";
      if (productos.length === 0) {
        const option = document.createElement("option");
        option.textContent = "No hay productos disponibles";
        option.disabled = true;
        selectProducto.appendChild(option);
        return;
      }
      productos.forEach((p) => {
        const option = document.createElement("option");
        option.value = p.nombre;
        option.textContent = p.nombre;
        selectProducto.appendChild(option);
      });
    }

    // Mostrar tabla del carrito
    function mostrarCarrito() {
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      tablaCarrito.innerHTML = "";

      if (carrito.length === 0) {
        tablaCarrito.innerHTML =
          "<tr><td colspan='5'>No hay productos en el carrito</td></tr>";
        totalCarrito.textContent = "Total: $0.00";
        return;
      }

      let total = 0;
      carrito.forEach((item) => {
        total += item.subtotal;
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${item.nombre}</td>
          <td>
            <input type="number" value="${item.cantidad}" min="1" class="cantidad-input" data-id="${item.id}">
          </td>
          <td>$${item.precio.toFixed(2)}</td>
          <td>$${item.subtotal.toFixed(2)}</td>
           <td>${item.fecha}</td> <!-- FECHA LISTA -->
          <td>
            <button class="btn-delete" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
          </td>
        `;
        tablaCarrito.appendChild(fila);
      });
      totalCarrito.textContent = `Total: $${total.toFixed(2)}`;

      // Detectar cambios de cantidad
      document.querySelectorAll(".cantidad-input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const id = parseInt(e.target.dataset.id);
          const nuevaCant = parseInt(e.target.value);
          if (nuevaCant < 1) return;
          let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
          carrito = carrito.map((item) =>
            item.id === id
              ? {
                  ...item,
                  cantidad: nuevaCant,
                  subtotal: nuevaCant * item.precio,
                }
              : item
          );
          localStorage.setItem("carrito", JSON.stringify(carrito));
          mostrarCarrito();
        });
      });
    }

    // Eliminar un producto
    window.eliminarDelCarrito = (id) => {
      let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      carrito = carrito.filter((item) => item.id !== id);
      localStorage.setItem("carrito", JSON.stringify(carrito));
      mostrarCarrito();
    };
  }
});


// RF4 – Búsqueda y Filtros

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("catalogo");
  const buscarTexto = document.getElementById("buscarTexto");
  const filtroCategoria = document.getElementById("filtroCategoria");
  const filtroEtiqueta = document.getElementById("filtroEtiqueta");

  if (contenedor) {
    cargarCategoriasFiltro();
    mostrarCatalogo();

    // Actualizar en tiempo real
    [buscarTexto, filtroCategoria, filtroEtiqueta].forEach((el) => {
      el.addEventListener("input", mostrarCatalogo);
      el.addEventListener("change", mostrarCatalogo);
    });

    // Cargar lista de categorías
    function cargarCategoriasFiltro() {
      const categorias = JSON.parse(localStorage.getItem("categorias")) || [];
      categorias.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat.nombre;
        option.textContent = cat.nombre;
        filtroCategoria.appendChild(option);
      });
    }

    // Mostrar catálogo con filtros
    function mostrarCatalogo() {
      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      contenedor.innerHTML = "";

      if (productos.length === 0) {
        contenedor.innerHTML = "<p>No hay productos registrados.</p>";
        return;
      }

      const texto = normalizar(buscarTexto.value);
      const categoria = filtroCategoria.value;
      const etiqueta = filtroEtiqueta.value;

      const filtrados = productos.filter((p) => {
        const coincideTexto =
          normalizar(p.nombre).includes(texto) ||
          normalizar(p.descripcion).includes(texto);
        const coincideCategoria = categoria === "" || p.categoria === categoria;
        const coincideEtiqueta = etiqueta === "" || p.etiqueta === etiqueta;
        return coincideTexto && coincideCategoria && coincideEtiqueta;
      });

      if (filtrados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos con esos filtros.</p>";
        return;
      }

      filtrados.forEach((p) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${p.imagen}" alt="${p.nombre}">
          <h3>${p.nombre}</h3>
          <p>${p.descripcion}</p>
          <p><strong>Categoría:</strong> ${p.categoria}</p>
          <p><strong>Etiqueta:</strong> ${p.etiqueta || "—"}</p>
          <p class="precio">Precio: $${p.precio.toFixed(2)}</p>
        `;
        contenedor.appendChild(card);
      });
    }

    // Función para normalizar texto (sin tildes y minúsculas)
    function normalizar(str) {
      return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    }
  }
});


// RF6 y RF7 – Usuarios e Inicio de Sesión

document.addEventListener("DOMContentLoaded", () => {
  const registroForm = document.getElementById("registroForm");
  const loginForm = document.getElementById("loginForm");

  crearAdminPorDefecto();

  // --- Registro ---
  if (registroForm) {
    registroForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombreRegistro").value.trim();
      const correo = document.getElementById("correoRegistro").value.trim().toLowerCase();
      const password = document.getElementById("passwordRegistro").value.trim();
      const rol = document.getElementById("rolRegistro").value;

      if (!nombre || !correo || !password) {
        alert("Completa todos los campos");
        return;
      }

      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

      if (usuarios.some((u) => u.correo === correo)) {
        alert("Ya existe un usuario con ese correo");
        return;
      }

      const nuevoUsuario = {
        id: Date.now(),
        nombre,
        correo,
        password,
        rol,
        fecha: new Date().toISOString().split("T")[0],
      };

      usuarios.push(nuevoUsuario);
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      alert("Registro exitoso ");
      registroForm.reset();
      window.location.href = "login.html";
    });
  }

  // --- Login ---
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.getElementById("loginCorreo").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value.trim();

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const usuario = usuarios.find(
        (u) => u.correo === correo && u.password === password
      );

      if (!usuario) {
        alert("Credenciales incorrectas ");
        return;
      }

      localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
      alert(`Bienvenido, ${usuario.nombre}  (${usuario.rol})`);

      if (usuario.rol === "Administrador") {
        window.location.href = "reportes.html";
      } else if (usuario.rol === "Vendedor") {
        window.location.href = "categorias.html";
      } else {
        window.location.href = "catalogo.html";
      }
    });
  }

  // --- Crear Admin por defecto ---
  function crearAdminPorDefecto() {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const existeAdmin = usuarios.some((u) => u.rol === "Administrador");
    if (!existeAdmin) {
      const admin = {
        id: 1,
        nombre: "Administrador EcoMarket",
        correo: "admin@ecomarket.com",
        password: "admin123",
        rol: "Administrador",
        fecha: new Date().toISOString().split("T")[0],
      };
      usuarios.push(admin);
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      console.log("Administrador por defecto creado (admin@ecomarket.com / admin123)");
    }
  }
});


// Mostrar enlace de "Reportes" solo para roles con permiso (Admin )
document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nav = document.querySelector(".nav-links");
  if (!nav) return;

  // Primero eliminar cualquier enlace duplicado
  const enlacesPrevios = nav.querySelectorAll("a");
  enlacesPrevios.forEach(a => {
    if (a.textContent === "Reportes") a.parentElement.remove();
  });

  // Solo mostrar si hay usuario con rol permitido
  if (usuario && (usuario.rol === "Administrador" )) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "../HTML/reportes.html";   
    a.textContent = "Reportes";
    nav.insertBefore(li, nav.lastElementChild); 
    li.appendChild(a);
  }
});








// RF5 – Consultas de Ganancias (Mensual / Producto)

document.addEventListener("DOMContentLoaded", () => {
  const tipoReporte = document.getElementById("tipoReporte");
  const anioInput = document.getElementById("anioReporte");
  const productoSelect = document.getElementById("productoReporte");
  const btnGenerar = document.getElementById("btnGenerarReporte");
  const tablaContainer = document.getElementById("tablaContainer");
  const ctx = document.getElementById("grafico");

  if (btnGenerar) {
    cargarProductosReporte();

    tipoReporte.addEventListener("change", () => {
      productoSelect.style.display =
        tipoReporte.value === "producto" ? "inline-block" : "none";
    });

    btnGenerar.addEventListener("click", () => {
      const tipo = tipoReporte.value;
      const anio = parseInt(anioInput.value);
      if (!anio) {
        alert("Por favor ingresa un año válido.");
        return;
      }

      if (tipo === "mensual") {
        generarReporteMensual(anio);
      } else {
        const producto = productoSelect.value;
        if (!producto) {
          alert("Selecciona un producto.");
          return;
        }
        generarReportePorProducto(anio, producto);
      }
    });
  }

  // Cargar productos disponibles
  function cargarProductosReporte() {
    const productos = JSON.parse(localStorage.getItem("productos")) || [];
    productoSelect.innerHTML = "<option value=''>Seleccionar producto</option>";
    productos.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.nombre;
      opt.textContent = p.nombre;
      productoSelect.appendChild(opt);
    });
  }

  // --- Reporte mensual ---
  function generarReporteMensual(anio) {
    const carrito = JSON.parse(localStorage.getItem("carritoHistorial")) || [];
    const meses = Array(12).fill(0);

    carrito.forEach((venta) => {
      const fecha = new Date(venta.fecha);
      const year = fecha.getFullYear();
      const mes = fecha.getMonth();
      if (year === anio) {
        const ganancia = (venta.precio - venta.costo) * venta.cantidad;
        meses[mes] += ganancia;
      }
    });

    mostrarTablaYGrafico(meses, anio, "mensual");
  }

  // --- Reporte por producto ---
  function generarReportePorProducto(anio, producto) {
    const carrito = JSON.parse(localStorage.getItem("carritoHistorial")) || [];
    const meses = Array(12).fill(0);

    carrito.forEach((venta) => {
      const fecha = new Date(venta.fecha);
      const year = fecha.getFullYear();
      const mes = fecha.getMonth();
      if (year === anio && venta.nombre === producto) {
        const ganancia = (venta.precio - venta.costo) * venta.cantidad;
        meses[mes] += ganancia;
      }
    });

    mostrarTablaYGrafico(meses, anio, "producto", producto);
  }

  // Mostrar tabla y gráfico
  function mostrarTablaYGrafico(meses, anio, tipo, producto = "") {
    const nombresMeses = [
      "Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"
    ];
    let html = `<table><thead><tr><th>Mes</th><th>Ganancia (COP)</th></tr></thead><tbody>`;
    meses.forEach((valor, i) => {
      html += `<tr><td>${nombresMeses[i]}</td><td>$${valor.toFixed(2)}</td></tr>`;
    });
    html += `</tbody></table>`;
    tablaContainer.innerHTML = html;

    // Destruir gráfico anterior si existe
    if (window.miGrafico) window.miGrafico.destroy();

    window.miGrafico = new Chart(ctx, {
      type: "bar",
      data: {
        labels: nombresMeses,
        datasets: [
          {
            label:
              tipo === "mensual"
                ? `Ganancias mensuales ${anio}`
                : `Ganancias de ${producto} (${anio})`,
            data: meses,
            backgroundColor: "#2e7d32aa",
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }
});


// CONTROL DE MENÚ SEGÚN ROL 

document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nav = document.querySelector(".nav-links");
  if (!nav) return;

  const links = nav.querySelectorAll("a");

  links.forEach(link => {
    const texto = link.textContent.trim();

    // SIN SESIÓN
    if (!usuario) {
      if (["Categorías", "Productos", "Reportes", "Usuarios","Carrito"].includes(texto)) {
        link.parentElement.style.display = "none";
      }
      return;
    }

    // ADMINISTRADOR
    if (usuario.rol === "Administrador") {
      if (["Carrito", "Catálogo","Inicio","Categorías", "Productos",].includes(texto)) {   
        link.parentElement.style.display = "none";
      }
      return;
    }

    // VENDEDOR
    if (usuario.rol === "Vendedor") {
      if (["Carrito", "Catálogo","Inicio","Reportes",].includes(texto)) {   
        link.parentElement.style.display = "none";
      }
      return;
    }

    // USUARIO FINAL
    if (usuario.rol === "Usuario Final") {
      if (["Categorías", "Productos", "Reportes", "Usuarios","Login","Inicio"].includes(texto)) {
        link.parentElement.style.display = "none";
      }
      return;
    }
  });
});



// RF6 - GESTIÓN DE USUARIOS

document.addEventListener("DOMContentLoaded", () => {
  const usuarioForm = document.getElementById("usuarioForm");
  const tablaUsuarios = document.getElementById("tablaUsuarios");

  if (!usuarioForm || !tablaUsuarios) return;

  const idInput = document.getElementById("usuarioId");
  const nombreInput = document.getElementById("nombreUsuario");
  const correoInput = document.getElementById("correoUsuario");
  const passInput = document.getElementById("passwordUsuario");
  const rolInput = document.getElementById("rolUsuario");

  mostrarUsuarios();

  // Guardar usuario (crear o editar)
  usuarioForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const correo = correoInput.value.trim().toLowerCase();
    const password = passInput.value.trim();
    const rol = rolInput.value;

    if (!nombre || !correo || !password) {
      alert("Completa todos los campos ");
      return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Validación: correo único
    const existeCorreo = usuarios.some(
      (u) => u.correo === correo && u.id != idInput.value
    );
    if (existeCorreo) {
      alert("Ya existe un usuario con ese correo ");
      return;
    }

    // EDITAR
    if (idInput.value) {
      usuarios = usuarios.map((u) =>
        u.id == idInput.value
          ? {
              ...u,
              nombre,
              correo,
              password,
              rol,
              fecha: new Date().toISOString().split("T")[0],
            }
          : u
      );
      alert("Usuario actualizado correctamente ✔");
    }
    // CREAR
    else {
      usuarios.push({
        id: Date.now(),
        nombre,
        correo,
        password,
        rol,
        fecha: new Date().toISOString().split("T")[0],
      });
      alert("Usuario registrado ✔");
    }

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    usuarioForm.reset();
    idInput.value = "";
    mostrarUsuarios();
  });

  // Mostrar usuarios en tabla
  function mostrarUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    tablaUsuarios.innerHTML = "";

    usuarios.forEach((u) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${u.id}</td>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td>${u.rol}</td>
        <td>${u.fecha}</td>
        <td>
          <button class="btn-edit" onclick="editarUsuario(${u.id})">Editar</button>
          <button class="btn-delete" onclick="eliminarUsuario(${u.id})">Eliminar</button>
        </td>
      `;
      tablaUsuarios.appendChild(tr);
    });
  }

  // Funciones globales
  window.editarUsuario = (id) => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const u = usuarios.find((x) => x.id === id);

    idInput.value = u.id;
    nombreInput.value = u.nombre;
    correoInput.value = u.correo;
    passInput.value = u.password;
    rolInput.value = u.rol;
  };

  window.eliminarUsuario = (id) => {
    if (!confirm("¿Eliminar este usuario?")) return;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios = usuarios.filter((u) => u.id !== id);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarUsuarios();
  };
});

// Agregar enlace "Usuarios" solo para administrador
document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nav = document.querySelector(".nav-links");
  if (!nav || !usuario) return;

  if (usuario.rol === "Administrador") {
    const li = document.createElement("li");
    const a = document.createElement("a");

    // IMPORTANTE: Ajustar ruta según la página actual
    const ruta = window.location.pathname.includes("/HTML/")
      ? "usuarios.html"
      : "HTML/usuarios.html";

    a.href = ruta;
    a.textContent = "Usuarios";
    li.appendChild(a);
    nav.appendChild(li);
  }
});


// Agregar enlace "carrito" solo para  USUARIO FINAL
document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nav = document.querySelector(".nav-links");
  if (!nav || !usuario) return;

  if (usuario.rol === "Usuario Final") {
    const li = document.createElement("li");
    const a = document.createElement("a");

    // IMPORTANTE: Ajustar ruta según la página actual
    const ruta = window.location.pathname.includes("/HTML/")
      ? "carrito.html"
      : "HTML/carrito.html";

    a.href = ruta;
    a.textContent = "carrito";
    li.appendChild(a);
    nav.appendChild(li);
  }
});





// BOTÓN CERRAR SESIÓN

document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  const nav = document.querySelector(".nav-links");
  if (!nav || !usuario) return;

  const li = document.createElement("li");
  const a = document.createElement("a");

  a.href = "#";
  a.textContent = "Cerrar Sesión";
  a.style.color = "red";
  a.style.fontWeight = "bold";

  a.addEventListener("click", () => {
    if (confirm("¿Deseas cerrar sesión?")) {
      localStorage.removeItem("usuarioActivo");
      alert("Sesión cerrada correctamente ");
      window.location.href = "../index.html";
    }
  });

  li.appendChild(a);
  nav.appendChild(li);
});

/* =========================================================
   BLOQUE PAUSERNAS TDR — Lógica del sitio
   El contenido vive en /content/*.json y se edita desde /admin
   ========================================================= */

(function () {
  "use strict";

  const ARCHIVOS = [
    "sitio",
    "inicio",
    "nosotros",
    "presentaciones",
    "integrantes",
    "galeria",
    "contacto",
  ];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const esc = (valor) =>
    String(valor ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  /* ---------------------------------------------------------
     Iconos (SVG en línea)
     --------------------------------------------------------- */
  const ICONS = {
    heart: {
      stroke: '<path d="M12 20.5s-7.5-4.7-7.5-9.6A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.5 2.7c0 4.9-7.5 9.6-7.5 9.6Z"/>',
    },
    sparkles: {
      stroke:
        '<path d="M12 3.5 13.6 8.4 18.5 10l-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6L12 3.5Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
    },
    users: {
      stroke:
        '<circle cx="9.5" cy="8" r="3.2"/><path d="M4 19.5v-1.2A3.8 3.8 0 0 1 7.8 14.5h3.4a3.8 3.8 0 0 1 3.8 3.8v1.2"/><path d="M16.6 5.2a3 3 0 0 1 0 5.7"/><path d="M17.2 14.6a3.6 3.6 0 0 1 2.8 3.5v1.4"/>',
    },
    drum: {
      stroke:
        '<ellipse cx="12" cy="7.5" rx="7.5" ry="3.2"/><path d="M4.5 7.5v9c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2v-9"/><path d="m8 11.5 8 5M16 11.5l-8 5"/>',
    },
    star: {
      stroke: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8L12 3.6Z"/>',
    },
    calendar: {
      stroke:
        '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    },
    pin: {
      stroke:
        '<path d="M12 21s6.8-5.3 6.8-11a6.8 6.8 0 1 0-13.6 0C5.2 15.7 12 21 12 21Z"/><circle cx="12" cy="10" r="2.6"/>',
    },
    phone: {
      stroke:
        '<path d="M6.2 3.5h2.6l1.5 3.8-2 1.4a12.4 12.4 0 0 0 5.6 5.6l1.4-2 3.8 1.5v2.6a2.2 2.2 0 0 1-2.4 2.2A17.3 17.3 0 0 1 4 5.9a2.2 2.2 0 0 1 2.2-2.4Z"/>',
    },
    mail: {
      stroke:
        '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4.5 8 6.4 4.5a2 2 0 0 0 2.2 0L19.5 8"/>',
    },
    clock: {
      stroke: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    },
    zoom: {
      stroke:
        '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5"/>',
    },
    arrow: { stroke: '<path d="M5 12h13M13 6l6 6-6 6"/>' },
    facebook: {
      fill: '<path d="M13.4 21v-7.4h2.5l.4-2.9h-2.9V8.6c0-.8.2-1.4 1.4-1.4h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.6v2.9h2.6V21h3.2Z"/>',
    },
    tiktok: {
      fill: '<path d="M16.8 3h-2.9v12.1a2.6 2.6 0 1 1-2.2-2.6V9.5a5.6 5.6 0 1 0 5.1 5.6V8.7c1 .9 2.3 1.5 3.7 1.6V7.4a3.9 3.9 0 0 1-3.7-4.4Z"/>',
    },
    instagram: {
      stroke:
        '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/>',
    },
    youtube: {
      stroke:
        '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.5 9.3 5 2.7-5 2.7V9.3Z" fill="currentColor" stroke="none"/>',
    },
    whatsapp: {
      stroke:
        '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M8.7 8.4c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.3 0 .5-.1.6l-.5.6c-.1.2-.2.4 0 .7a6.4 6.4 0 0 0 2.9 2.5c.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.7.8c.3.1.5.2.5.3.1.4 0 1.2-.5 1.7-.5.5-1.2.7-2 .6a9 9 0 0 1-6.6-6.1c-.1-.7 0-1.4.3-1.7Z"/>',
    },
    music: {
      stroke:
        '<path d="M9 18V6.2l10-2v11.3"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="16.5" cy="15.5" r="2.6"/>',
    },
  };

  function icono(nombre) {
    const def = ICONS[nombre] || ICONS.sparkles;
    if (def.fill) {
      return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${def.fill}</svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${def.stroke}</svg>`;
  }

  /* ---------------------------------------------------------
     Carga de contenido
     --------------------------------------------------------- */
  async function cargarContenido() {
    if (location.protocol === "file:") {
      return window.PAUSERNAS_DATOS || null;
    }
    try {
      const pares = await Promise.all(
        ARCHIVOS.map(async (clave) => {
          const res = await fetch(`content/${clave}.json`, { cache: "no-cache" });
          if (!res.ok) throw new Error(`${res.status} en ${clave}.json`);
          return [clave, await res.json()];
        })
      );
      return Object.fromEntries(pares);
    } catch (error) {
      console.warn(
        "[Pausernas] No se pudo leer /content/*.json, se usa el respaldo local.",
        error
      );
      return window.PAUSERNAS_DATOS || null;
    }
  }

  /* ---------------------------------------------------------
     Render
     --------------------------------------------------------- */
  function renderSitio(sitio, contacto) {
    if (!sitio) return;

    if (sitio.seo_titulo) document.title = sitio.seo_titulo;
    const desc = $('meta[name="description"]');
    if (desc && sitio.seo_descripcion) desc.setAttribute("content", sitio.seo_descripcion);

    const ogTitulo = $('meta[property="og:title"]');
    if (ogTitulo && sitio.seo_titulo) ogTitulo.setAttribute("content", sitio.seo_titulo);
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc && sitio.seo_descripcion) ogDesc.setAttribute("content", sitio.seo_descripcion);

    $$(".brand__logo").forEach((img) => {
      if (sitio.logo) img.src = sitio.logo;
    });
    const brandName = $("#brandName");
    if (brandName) brandName.textContent = sitio.marca || "Pausernas";
    const brandSub = $("#brandSub");
    if (brandSub) brandSub.textContent = sitio.descriptor || "Bloque folclórico";

    const year = new Date().getFullYear();
    const copyright = $("#copyright");
    if (copyright) {
      copyright.textContent = `© ${year} ${sitio.copyright || sitio.nombre || ""}`.trim();
    }
    const credito = $(".footer__credit");
    if (credito && sitio.credito) credito.textContent = sitio.credito;

    const footerTexto = $("#footerText");
    if (footerTexto) footerTexto.textContent = sitio.footer_texto || "";

    if (contacto && Array.isArray(contacto.redes)) {
      renderSociales($("#footerSocial"), contacto.redes);
    }
  }

  function renderSociales(contenedor, redes) {
    if (!contenedor) return;
    const esFooter = contenedor.id === "footerSocial";
    contenedor.innerHTML = (redes || [])
      .filter((r) => r && r.url)
      .map(
        (r) => `<a class="social__link${esFooter ? " social__link--icon" : ""}" href="${esc(
          r.url
        )}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.nombre)}">
          ${icono(r.icono || "facebook")}
          ${esFooter ? "" : `<span>${esc(r.nombre)}</span>`}
        </a>`
      )
      .join("");
  }

  function renderInicio(inicio, sitio) {
    if (!inicio) return;

    const fondo = inicio.fondo || "imagenes/fondo-hero.svg";
    document.documentElement.style.setProperty(
      "--hero-image",
      `url("${new URL(fondo, document.baseURI).href}")`
    );

    const set = (campo, valor) => {
      const el = $(`[data-hero="${campo}"]`);
      if (el) el.textContent = valor || "";
    };
    set("etiqueta", inicio.etiqueta);
    set("titulo", inicio.titulo);
    set("titulo_destacado", inicio.titulo_destacado);
    set("texto", inicio.texto);

    const btnPrincipal = $('[data-hero-btn="principal"]');
    if (btnPrincipal && inicio.boton_principal) {
      btnPrincipal.href = inicio.boton_principal.enlace || "#presentaciones";
      const span = btnPrincipal.querySelector("span");
      if (span) span.textContent = inicio.boton_principal.texto || "Ver presentaciones";
    }
    const btnSecundario = $('[data-hero-btn="secundario"]');
    if (btnSecundario && inicio.boton_secundario) {
      btnSecundario.href = inicio.boton_secundario.enlace || "#contacto";
      btnSecundario.textContent = inicio.boton_secundario.texto || "Contáctanos";
    }

    const foto = $("#heroPhoto");
    if (foto && inicio.foto) {
      foto.src = inicio.foto;
      foto.alt = inicio.foto_alt || "Integrantes del bloque";
    }
    const fotoTitulo = $("#heroPhotoTitle");
    if (fotoTitulo) fotoTitulo.textContent = inicio.foto_titulo || "";
    const fotoSub = $("#heroPhotoSub");
    if (fotoSub) fotoSub.textContent = inicio.foto_subtitulo || "";

    const facts = $("#heroFacts");
    if (facts) {
      const datos = Array.isArray(inicio.datos) && inicio.datos.length
        ? inicio.datos
        : [
            { valor: "2023", etiqueta: "Año de fundación" },
            { valor: "Danza + música", etiqueta: "En cada presentación" },
            { valor: "A pedido", etiqueta: "Presentaciones" },
          ];
      facts.innerHTML = datos
        .map(
          (d) => `<li class="fact">
            <span class="fact__value">${esc(d.valor)}</span>
            <span class="fact__label">${esc(d.etiqueta)}</span>
          </li>`
        )
        .join("");
    }

    const track = $("#marqueeTrack");
    if (track) {
      const palabras = (inicio.marquesina || ["Tradición", "Color", "Pasión"]).filter(Boolean);
      const bloque = palabras
        .map((p) => `<span class="marquee__item">${esc(p)}</span>`)
        .join("");
      track.innerHTML = bloque.repeat(2) + bloque.repeat(2);
    }

    // Sello con el año de fundación
    const anio = (sitio && String(sitio.fundacion || "").match(/\b(19|20)\d{2}\b/)) || [];
    const badge = $(".about__badge");
    if (badge && anio[0]) badge.textContent = `Est. ${anio[0]}`;
  }

  function renderNosotros(nosotros) {
    if (!nosotros) return;

    const titulo = $("#aboutTitle");
    if (titulo) titulo.textContent = nosotros.titulo || "Sobre nosotros";
    const intro = $("#aboutIntro");
    if (intro) intro.textContent = nosotros.intro || "";

    const parrafos = $("#aboutParagraphs");
    if (parrafos) {
      parrafos.innerHTML = (nosotros.parrafos || [])
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
    }

    const img = $("#aboutImg");
    if (img && nosotros.imagen) {
      img.src = nosotros.imagen;
      img.alt = nosotros.imagen_alt || "Presentación del bloque";
      img.loading = "lazy";
      img.decoding = "async";
    }

    const cita = $("#aboutQuote");
    if (cita) {
      if (nosotros.cita) {
        cita.textContent = nosotros.cita;
        cita.hidden = false;
      } else {
        cita.hidden = true;
      }
    }

    const valores = $("#aboutValues");
    if (valores) {
      valores.innerHTML = (nosotros.valores || [])
        .map(
          (v, i) => `<article class="value reveal" style="--i:${i}">
            <span class="value__icon">${icono(v.icono)}</span>
            <div>
              <h3>${esc(v.titulo)}</h3>
              <p>${esc(v.texto)}</p>
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderPresentaciones(datos) {
    if (!datos) return;

    const titulo = $("#showsTitle");
    if (titulo) titulo.textContent = datos.titulo || "Presentaciones";
    const intro = $("#showsIntro");
    if (intro) intro.textContent = datos.intro || "";

    const formatos = $("#showsFormats");
    if (formatos) {
      formatos.innerHTML = (datos.formatos || [])
        .map(
          (f, i) => `<article class="show-card reveal" style="--i:${i}">
            <span class="show-card__icon">${icono(f.icono)}</span>
            <h3 class="show-card__title">${esc(f.titulo)}</h3>
            <p class="show-card__text">${esc(f.texto)}</p>
          </article>`
        )
        .join("");
    }

    const lista = $("#spacesList");
    if (lista) {
      const espacios = datos.espacios || [];
      lista.innerHTML = espacios
        .map(
          (e, i) => `<article class="space reveal" style="--i:${i}">
            <span class="space__num">${String(i + 1).padStart(2, "0")}</span>
            <div>
              <h4 class="space__name">${esc(e.nombre)}</h4>
              <p class="space__text">${esc(e.texto)}</p>
            </div>
          </article>`
        )
        .join("");
      const bloque = $("#spacesBlock");
      if (bloque) bloque.hidden = espacios.length === 0;
    }

    const eventos = (datos.eventos || []).filter((e) => e && e.titulo);
    const bloqueEventos = $("#eventsBlock");
    const listaEventos = $("#eventsList");
    if (bloqueEventos && listaEventos) {
      bloqueEventos.hidden = eventos.length === 0;
      listaEventos.innerHTML = eventos
        .map((e) => {
          const f = fechaPartes(e.fecha);
          return `<article class="event reveal">
            <div class="event__date">
              <strong>${esc(f.dia || "—")}</strong>
              <span>${esc(f.mes || "")}</span>
            </div>
            <div>
              <h4 class="event__title">${esc(e.titulo)}</h4>
              <p class="event__meta">${[e.lugar, e.ciudad, e.hora].filter(Boolean).map(esc).join(" · ")}</p>
            </div>
          </article>`;
        })
        .join("");
    }
  }

  function fechaPartes(iso) {
    if (!iso) return {};
    const d = new Date(`${iso}T12:00:00`);
    if (Number.isNaN(d.getTime())) return {};
    const mes = new Intl.DateTimeFormat("es", { month: "short" })
      .format(d)
      .replace(".", "")
      .toUpperCase();
    return { dia: String(d.getDate()).padStart(2, "0"), mes };
  }

  function iniciales(texto) {
    const ignorar = new Set(["de", "del", "la", "las", "el", "los", "y", "e", "en", "para"]);
    const palabras = String(texto || "")
      .trim()
      .split(/\s+/)
      .filter((p) => p && !ignorar.has(p.toLowerCase()));
    return palabras
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();
  }

  function renderIntegrantes(datos) {
    if (!datos) return;

    const titulo = $("#castTitle");
    if (titulo) titulo.textContent = datos.titulo || "El elenco";
    const intro = $("#castIntro");
    if (intro) intro.textContent = datos.intro || "";

    const grid = $("#castGrid");
    if (!grid) return;

    grid.innerHTML = (datos.integrantes || [])
      .map((p, i) => {
        const nombre = (p.nombre || "").trim();
        const rol = (p.rol || "").trim();
        const principal = nombre || rol;
        const secundario = nombre ? rol : "";
        const avatar = p.foto
          ? `<img src="${esc(p.foto)}" alt="${esc(nombre || rol)}" loading="lazy" decoding="async">`
          : `<span>${esc(iniciales(principal) || "TDR")}</span>`;

        return `<article class="cast-card reveal" style="--i:${i}">
          <div class="cast-card__top">
            <div class="cast-card__avatar">${avatar}</div>
            <span class="cast-card__index">${String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 class="cast-card__name">${esc(principal)}</h3>
          ${secundario ? `<p class="cast-card__role">${esc(secundario)}</p>` : ""}
          <p class="cast-card__text">${esc(p.descripcion)}</p>
        </article>`;
      })
      .join("");
  }

  let galeriaVisible = [];

  function renderGaleria(datos) {
    if (!datos) return;

    const titulo = $("#galleryTitle");
    if (titulo) titulo.textContent = datos.titulo || "Galería";
    const intro = $("#galleryIntro");
    if (intro) intro.textContent = datos.intro || "";

    const imagenes = (datos.imagenes || []).filter((i) => i && i.imagen);
    const grid = $("#galleryGrid");
    const filtros = $("#galleryFilters");
    if (!grid) return;

    grid.innerHTML = imagenes
      .map(
        (img, i) => `<figure class="tile reveal" data-cat="${esc(img.categoria || "General")}" style="--i:${i}">
          <button class="tile__btn" type="button" data-index="${i}" aria-label="Ampliar imagen: ${esc(img.alt || "")}">
            <img src="${esc(img.imagen)}" alt="${esc(img.alt || "")}" loading="lazy" decoding="async">
            <span class="tile__overlay">
              <span class="tile__cat">${esc(img.categoria || "Galería")}</span>
              ${icono("zoom")}
            </span>
          </button>
        </figure>`
      )
      .join("");

    const categorias = ["Todo", ...new Set(imagenes.map((i) => i.categoria || "General"))];
    if (filtros) {
      filtros.innerHTML = categorias
        .map(
          (c, i) => `<button class="filter${i === 0 ? " is-active" : ""}" type="button" data-filter="${esc(
            i === 0 ? "*" : c
          )}" aria-pressed="${i === 0}">${esc(c)}</button>`
        )
        .join("");
    }

    galeriaVisible = imagenes.map((img) => ({ src: img.imagen, alt: img.alt || "" }));
    $$(".tile__btn", grid).forEach((btn, i) => {
      btn.dataset.visibleIndex = String(i);
    });

    // Filtros
    if (filtros) {
      filtros.addEventListener("click", (event) => {
        const boton = event.target.closest(".filter");
        if (!boton) return;
        const filtro = boton.dataset.filter;
        $$(".filter", filtros).forEach((b) => {
          const activo = b === boton;
          b.classList.toggle("is-active", activo);
          b.setAttribute("aria-pressed", String(activo));
        });

        const visibles = [];
        $$(".tile", grid).forEach((tile) => {
          const coincide = filtro === "*" || tile.dataset.cat === filtro;
          tile.classList.toggle("is-hidden", !coincide);
          if (coincide) {
            const btn = tile.querySelector(".tile__btn");
            const idx = Number(btn.dataset.index);
            btn.dataset.visibleIndex = String(visibles.length);
            visibles.push({ src: imagenes[idx].imagen, alt: imagenes[idx].alt || "" });
          }
        });
        galeriaVisible = visibles;
      });
    }

    grid.addEventListener("click", (event) => {
      const boton = event.target.closest(".tile__btn");
      if (!boton) return;
      const idx = Number(boton.dataset.visibleIndex ?? boton.dataset.index);
      abrirLightbox(idx);
    });
  }

  function renderContacto(datos) {
    if (!datos) return;

    const titulo = $("#contactTitle");
    if (titulo) titulo.textContent = datos.titulo || "Contáctanos";
    const intro = $("#contactIntro");
    if (intro) intro.textContent = datos.intro || "";

    renderSociales($("#contactSocial"), datos.redes);

    const detalles = $("#contactDetails");
    if (detalles) {
      const items = [];
      if (datos.direccion) {
        items.push(`
          <a class="detail" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            datos.direccion
          )}" target="_blank" rel="noopener noreferrer">
            <span class="detail__icon">${icono("pin")}</span>
            <span><span class="detail__label">Dirección</span>${esc(datos.direccion)}</span>
          </a>`);
      }
      if (datos.telefono) {
        items.push(`
          <a class="detail" href="tel:${esc(datos.telefono.replace(/\s/g, ""))}">
            <span class="detail__icon">${icono("phone")}</span>
            <span><span class="detail__label">Teléfono</span>${esc(datos.telefono)}</span>
          </a>`);
      }
      if (datos.whatsapp) {
        const numero = String(datos.whatsapp).replace(/[^\d]/g, "");
        items.push(`
          <a class="detail" href="https://wa.me/${esc(numero)}" target="_blank" rel="noopener noreferrer">
            <span class="detail__icon">${icono("whatsapp")}</span>
            <span><span class="detail__label">WhatsApp</span>${esc(datos.whatsapp)}</span>
          </a>`);
      }
      if (datos.email) {
        items.push(`
          <a class="detail" href="mailto:${esc(datos.email)}">
            <span class="detail__icon">${icono("mail")}</span>
            <span><span class="detail__label">Correo</span>${esc(datos.email)}</span>
          </a>`);
      }
      if (datos.horarios) {
        items.push(`
          <div class="detail">
            <span class="detail__icon">${icono("clock")}</span>
            <span><span class="detail__label">Ensayos</span>${esc(datos.horarios)}</span>
          </div>`);
      }
      detalles.innerHTML = items.join("");
      detalles.hidden = items.length === 0;
    }

    const form = datos.formulario || {};
    const formTitulo = $("#formTitle");
    if (formTitulo && form.titulo) formTitulo.textContent = form.titulo;
    const formTexto = $("#formText");
    if (formTexto) formTexto.textContent = form.texto || "";
    const submit = $("#formSubmit span");
    if (submit && form.boton) submit.textContent = form.boton;
  }

  /* ---------------------------------------------------------
     Interacciones
     --------------------------------------------------------- */
  function iniciarHeader() {
    const header = $("#header");
    const barra = $("#scrollBar");
    const toTop = $("#toTop");

    const alScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 30);
      toTop.classList.toggle("is-visible", y > 600);
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      if (barra) barra.style.width = `${alto > 0 ? (y / alto) * 100 : 0}%`;
    };

    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });

    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function iniciarMenu() {
    const burger = $("#burger");
    const nav = $("#nav");
    if (!burger || !nav) return;

    const cerrar = () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menú");
      document.body.style.overflow = "";
    };

    burger.addEventListener("click", () => {
      const abierto = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(abierto));
      burger.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      document.body.style.overflow = abierto ? "hidden" : "";
    });

    $$(".nav__link", nav).forEach((link) => link.addEventListener("click", cerrar));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) cerrar();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) cerrar();
    });
  }

  function iniciarNavActiva() {
    const enlaces = $$(".nav__link");
    const secciones = ["inicio", "nosotros", "presentaciones", "integrantes", "galeria", "contacto"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !secciones.length) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          enlaces.forEach((a) => {
            a.classList.toggle(
              "is-active",
              a.getAttribute("href") === `#${entrada.target.id}`
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    secciones.forEach((seccion) => observador.observe(seccion));
  }

  function iniciarRevelado() {
    const elementos = $$(".reveal:not(.is-visible)");
    if (!elementos.length) return;

    if (!("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("is-visible");
          obs.unobserve(entrada.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elementos.forEach((el) => observador.observe(el));
  }

  /* ---------------- Lightbox ---------------- */
  let lbIndice = 0;
  let lbFocoPrevio = null;

  function abrirLightbox(indice) {
    if (!galeriaVisible.length) return;
    const total = galeriaVisible.length;
    const posicion = Number.isFinite(indice) ? indice : 0;
    const caja = $("#lightbox");
    lbIndice = ((posicion % total) + total) % total;
    lbFocoPrevio = document.activeElement;
    actualizarLightbox();
    caja.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }

  function actualizarLightbox() {
    const item = galeriaVisible[lbIndice];
    if (!item) return;
    $("#lbImage").src = item.src;
    $("#lbImage").alt = item.alt;
    $("#lbCaption").textContent = item.alt;
  }

  function cerrarLightbox() {
    const caja = $("#lightbox");
    if (caja.hidden) return;
    caja.hidden = true;
    document.body.style.overflow = "";
    if (lbFocoPrevio && typeof lbFocoPrevio.focus === "function") lbFocoPrevio.focus();
  }

  function moverLightbox(paso) {
    if (!galeriaVisible.length) return;
    lbIndice = (lbIndice + paso + galeriaVisible.length) % galeriaVisible.length;
    actualizarLightbox();
  }

  function iniciarLightbox() {
    $("#lbClose").addEventListener("click", cerrarLightbox);
    $("#lbPrev").addEventListener("click", () => moverLightbox(-1));
    $("#lbNext").addEventListener("click", () => moverLightbox(1));
    $("#lightbox").addEventListener("click", (event) => {
      if (event.target.id === "lightbox") cerrarLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if ($("#lightbox").hidden) return;
      if (event.key === "Escape") cerrarLightbox();
      if (event.key === "ArrowLeft") moverLightbox(-1);
      if (event.key === "ArrowRight") moverLightbox(1);
    });

    // Deslizar en móvil
    const img = $("#lbImage");
    let x0 = null;
    img.addEventListener("touchstart", (e) => {
      x0 = e.changedTouches[0].screenX;
    });
    img.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].screenX - x0;
      if (Math.abs(dx) > 50) moverLightbox(dx > 0 ? -1 : 1);
      x0 = null;
    });
  }

  /* ---------------- Formulario ---------------- */
  function iniciarFormulario() {
    const form = $("#contactForm");
    if (!form) return;
    const estado = $("#formStatus");
    const boton = $("#formSubmit");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      estado.className = "form__status";
      estado.textContent = "Enviando mensaje…";
      boton.disabled = true;

      const datos = new FormData(form);
      if (datos.get("bot-field")) return; // honeypot

      try {
        const respuesta = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(datos).toString(),
        });
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        estado.className = "form__status is-ok";
        estado.textContent = "¡Gracias! Tu mensaje fue enviado. Te responderemos pronto.";
        form.reset();
      } catch (error) {
        estado.className = "form__status is-error";
        estado.textContent =
          location.protocol === "file:"
            ? "Este formulario funciona en el sitio publicado en Netlify."
            : "No pudimos enviar el mensaje. Escríbenos por nuestras redes sociales.";
      } finally {
        boton.disabled = false;
      }
    });
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */
  async function iniciar() {
    const contenido = await cargarContenido();

    if (!contenido) {
      console.warn("[Pausernas] Sin contenido disponible.");
      return;
    }

    renderSitio(contenido.sitio, contenido.contacto);
    renderInicio(contenido.inicio, contenido.sitio);
    renderNosotros(contenido.nosotros);
    renderPresentaciones(contenido.presentaciones);
    renderIntegrantes(contenido.integrantes);
    renderGaleria(contenido.galeria);
    renderContacto(contenido.contacto);

    iniciarHeader();
    iniciarMenu();
    iniciarNavActiva();
    iniciarRevelado();
    iniciarLightbox();
    iniciarFormulario();
    document.body.classList.add("is-ready");

    // Enlaces directos: el contenido se dibuja después de cargar, así que
    // hay que volver a ubicar la sección indicada en la URL.
    if (location.hash.length > 1) {
      const destino = document.getElementById(location.hash.slice(1));
      if (destino) {
        requestAnimationFrame(() => destino.scrollIntoView({ block: "start" }));
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();

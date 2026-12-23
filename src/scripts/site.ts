// Interacciones del sitio. Sin dependencias ni servicios de terceros.
const html = document.documentElement;
html.classList.add('js');

/* ── Cabecera: se esconde al bajar y vuelve al subir ── */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = scrollY;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY;
    if (y < 400 || y < lastY - 4) header.dataset.hidden = 'false';
    else if (y > lastY + 4 && !document.querySelector('dialog[open]')) header.dataset.hidden = 'true';
    lastY = y;
  };
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  header.addEventListener('focusin', () => (header.dataset.hidden = 'false'));
}

/* ── Menú del celular ── */
const menu = document.getElementById('menu-movil') as HTMLDialogElement | null;
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-menu-open]') && menu && !menu.open) {
    menu.showModal();
    html.classList.add('menu-open');
  }
  if (t.closest('[data-menu-close]') && menu?.open) menu.close();
});
menu?.addEventListener('close', () => html.classList.remove('menu-open'));

/* ── Entradas al hacer scroll ── */
const reveals = document.querySelectorAll<HTMLElement>('.reveal, .img-reveal:not(.reveal .img-reveal)');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target as HTMLElement;
        if (el.dataset.delay) el.style.setProperty('--d', `${el.dataset.delay}ms`);
        el.classList.add('is-in');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

/* ── Pódcast: el reproductor de YouTube se crea al pulsar ── */
const pausarClips = (menos?: HTMLVideoElement) =>
  document.querySelectorAll<HTMLVideoElement>('[data-clip] video').forEach((v) => v !== menos && v.pause());
document.querySelectorAll<HTMLElement>('[data-yt]').forEach((caja) => {
  caja.querySelector('[data-yt-play]')?.addEventListener('click', (e) => {
    const m = e as MouseEvent;
    if (m.ctrlKey || m.metaKey || m.shiftKey) return; // abrir en otra pestaña
    e.preventDefault();
    pausarClips();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${caja.dataset.yt}?autoplay=1&rel=0`;
    f.title = caja.dataset.ytTitle ?? 'YouTube';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    caja.replaceChildren(f);
    f.focus();
  });
});

/* ── Videos propios: portada con botón; suena uno a la vez ── */
document.querySelectorAll<HTMLElement>('[data-clip]').forEach((caja) => {
  const v = caja.querySelector('video');
  if (!v) return;
  caja.querySelector('[data-clip-play]')?.addEventListener('click', () => {
    caja.classList.add('is-playing');
    v.focus();
    v.play().catch(() => {}); // si el navegador lo bloquea, quedan los controles
  });
  v.addEventListener('play', () => pausarClips(v));
  v.addEventListener('ended', () => {
    v.currentTime = 0;
    if (!document.fullscreenElement) caja.classList.remove('is-playing');
  });
});

/* ── Trayectoria: abre el hito del enlace (#2008…) y «desplegar todo» ── */
const hitos = [...document.querySelectorAll<HTMLDetailsElement>('.milestone')];
if (hitos.length) {
  const abrirHash = () => {
    const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    const d = el?.querySelector<HTMLDetailsElement>('details');
    if (d) d.open = true;
  };
  abrirHash();
  addEventListener('hashchange', abrirHash);
  const btn = document.querySelector<HTMLButtonElement>('[data-toggle-all]');
  const sync = () => {
    if (!btn) return;
    const todos = hitos.every((d) => d.open);
    btn.textContent = todos ? btn.dataset.closeText! : btn.dataset.openText!;
    btn.setAttribute('aria-expanded', String(todos));
  };
  btn?.addEventListener('click', () => {
    const abrir = !hitos.every((d) => d.open);
    hitos.forEach((d) => (d.open = abrir));
    sync();
  });
  hitos.forEach((d) => d.addEventListener('toggle', sync));
  sync();
}

/* ── Prensa: filtro por tema ── */
const filtros = document.querySelector<HTMLElement>('[data-filters]');
const lista = document.querySelector<HTMLElement>('[data-press-list]');
if (filtros && lista) {
  filtros.hidden = false;
  const estado = document.querySelector<HTMLElement>('[data-filter-status]');
  const items = [...lista.querySelectorAll<HTMLElement>('.press')];
  filtros.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-filter]');
    if (!b) return;
    const tema = b.dataset.filter!;
    filtros.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let n = 0;
    for (const it of items) {
      const ver = !tema || (it.dataset.temas ?? '').split(' ').includes(tema);
      it.hidden = !ver;
      if (ver) n++;
    }
    if (estado) estado.textContent = html.lang.startsWith('es') ? `${n} publicaciones` : `${n} articles`;
  });
}

/* ── Formulario de contacto ── */
const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const t0 = Date.now();
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const boton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const textoBoton = boton.innerHTML;
  const es = form.dataset.lang === 'es';
  const enDominio = /(^|\.)jorgecamilognecco\.com$/.test(location.hostname);

  const msgs: Record<string, string> = es
    ? {
        valueMissing: 'Este campo es obligatorio.',
        typeMismatch: 'Escribe un correo válido, por ejemplo nombre@empresa.com.',
        tooShort: 'Escribe un poco más (mínimo 10 caracteres).',
        consent: 'Es necesario aceptar la política de privacidad.',
      }
    : {
        valueMissing: 'This field is required.',
        typeMismatch: 'Enter a valid email, for example name@company.com.',
        tooShort: 'Please write a little more (at least 10 characters).',
        consent: 'You need to accept the privacy policy.',
      };

  const decir = (texto: string, tipo: 'ok' | 'error' | '' = '') => {
    status.textContent = texto;
    status.dataset.tipo = tipo;
  };

  const marcar = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const contenedor = el.closest('.field, .check')!;
    contenedor.querySelector('.field__err')?.remove();
    if (el.validity.valid) {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      return true;
    }
    const err = document.createElement('p');
    err.className = 'field__err';
    err.id = `${el.id}-err`;
    err.textContent =
      el.type === 'checkbox'
        ? msgs.consent
        : el.validity.valueMissing
          ? msgs.valueMissing
          : el.validity.typeMismatch
            ? msgs.typeMismatch
            : el.validity.tooShort
              ? msgs.tooShort
              : el.validationMessage;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', err.id);
    contenedor.append(err);
    return false;
  };

  const campos = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]')];
  campos.forEach((el) =>
    el.addEventListener('change', () => {
      if (el.hasAttribute('aria-invalid')) marcar(el);
    })
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const malos = campos.filter((el) => !marcar(el));
    if (malos.length) {
      decir(form.dataset.revisar!, 'error');
      malos[0].focus();
      return;
    }
    if (!enDominio) {
      decir(form.dataset.preview!, 'error');
      return;
    }
    const datos = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const cuerpo = {
      nombre: datos.nombre,
      organizacion: datos.organizacion ?? '',
      correo: datos.correo,
      pais: datos.pais ?? '',
      motivo: datos.motivo,
      mensaje: datos.mensaje,
      consentimiento: datos.consentimiento === 'on',
      web: datos.web ?? '',
      idioma: es ? 'es' : 'en',
      t: Date.now() - t0,
    };
    boton.disabled = true;
    boton.textContent = form.dataset.enviando!;
    decir('');
    try {
      const r = await fetch('/wp-json/jcg/v1/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(cuerpo),
        credentials: 'omit',
      });
      if (r.ok) {
        form.reset();
        decir(form.dataset.ok!, 'ok');
      } else if (r.status === 429) {
        decir(form.dataset.muchos!, 'error');
      } else {
        decir(form.dataset.error!, 'error');
      }
    } catch {
      decir(form.dataset.error!, 'error');
    } finally {
      boton.disabled = false;
      boton.innerHTML = textoBoton;
    }
  });
}

<?php
/**
 * Plugin Name:       Jorge Camilo Gnecco — Web
 * Description:       Web personal de Jorge Camilo Gnecco Espinosa en español (/) e inglés (/en/): perfil, trayectoria, empresas, visión, prensa y contacto. Se publica desde Ajustes → Web Jorge Camilo Gnecco.
 * Version:           __JCG_VERSION__
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Jorge Camilo Gnecco Espinosa
 * License:           Propietaria
 *
 * Las páginas son HTML ya compilado (pages/) y los recursos estáticos (site/)
 * los sirve el servidor directamente. Este archivo solo decide qué página
 * corresponde a cada dirección y recibe el formulario de contacto. No toca el
 * tema ni el contenido de WordPress: al desactivar el plugin vuelve la web anterior.
 *
 * Estados (opción jcg_live):
 * - Vista previa (por defecto): solo los administradores conectados ven la web nueva.
 * - Publicada: todos los visitantes. Las direcciones de la web anterior que ya
 *   no existen redirigen a su equivalente o muestran la página 404 nueva.
 *
 * Formulario de contacto: POST /wp-json/jcg/v1/contacto → correo a la dirección
 * de la opción jcg_contact_to (por defecto, el correo de administración de
 * WordPress). Los mensajes no se guardan en la base de datos.
 */

defined( 'ABSPATH' ) || exit;

define( 'JCG_VERSION', '__JCG_VERSION__' );
define( 'JCG_OPTION', 'jcg_live' );
define( 'JCG_TO_OPTION', 'jcg_contact_to' );
define( 'JCG_SLUG', 'jorge-camilo-gnecco-web' );
define( 'JCG_DIR', __DIR__ );

add_action( 'init', 'jcg_route', 0 );
add_action( 'template_redirect', 'jcg_fallback', 0 );
add_action( 'rest_api_init', 'jcg_rest_routes' );
add_filter( 'robots_txt', 'jcg_robots', 99, 2 );
add_filter( 'wp_sitemaps_enabled', 'jcg_sitemaps_enabled', 99 );
add_action( 'admin_menu', 'jcg_admin_menu' );
add_action( 'admin_init', 'jcg_admin_init' );
add_action( 'admin_post_jcg_upload_img', 'jcg_handle_img_upload' );
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'jcg_action_links' );
add_action( 'add_option_' . JCG_OPTION, 'jcg_purge_cache' );
add_action( 'update_option_' . JCG_OPTION, 'jcg_purge_cache' );
add_action( 'admin_init', 'jcg_protect_uploads' );
add_action( 'plugins_loaded', 'jcg_block_xmlrpc', 0 );
add_filter( 'xmlrpc_enabled', '__return_false' );
add_filter( 'rest_endpoints', 'jcg_hide_users_endpoint' );
remove_action( 'wp_head', 'wp_generator' );
add_filter( 'the_generator', '__return_empty_string' );
register_activation_hook( __FILE__, 'jcg_purge_cache' );
register_deactivation_hook( __FILE__, 'jcg_purge_cache' );

/*
 * ───────── Protección de WordPress ─────────
 * Medidas generales; valen también en vista previa.
 */

// Sin editor de archivos en el panel: una cuenta robada no puede escribir código.
if ( ! defined( 'DISALLOW_FILE_EDIT' ) ) {
	define( 'DISALLOW_FILE_EDIT', true );
}

/** XML-RPC no se usa y sirve para probar contraseñas en masa. */
function jcg_block_xmlrpc() {
	if ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) {
		status_header( 403 );
		exit;
	}
}

/** Los nombres de usuario no se publican a quien no ha entrado. */
function jcg_hide_users_endpoint( $endpoints ) {
	if ( is_user_logged_in() ) {
		return $endpoints;
	}
	foreach ( array_keys( $endpoints ) as $route ) {
		if ( 0 === strpos( $route, '/wp/v2/users' ) ) {
			unset( $endpoints[ $route ] );
		}
	}
	return $endpoints;
}

/** wp-content/uploads solo guarda archivos: nada de PHP ejecutable. Respeta un .htaccess ajeno. */
function jcg_protect_uploads() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$up   = wp_upload_dir( null, false );
	$file = trailingslashit( $up['basedir'] ) . '.htaccess';
	if ( ! empty( $up['error'] ) || ! is_dir( $up['basedir'] ) || file_exists( $file ) ) {
		return;
	}
	$rules = "# Jorge Camilo Gnecco — Web: sin PHP ni listados en uploads\nOptions -Indexes\n<FilesMatch \"\\.(?i:php[0-9]?|phtml|phar|phps)$\">\n\tRequire all denied\n</FilesMatch>\n";
	@file_put_contents( $file, $rules ); // phpcs:ignore
}

function jcg_is_live() {
	return (bool) get_option( JCG_OPTION, false );
}

/** Dirección de la web tal como está guardada en WordPress (sin filtros de idioma). */
function jcg_home( $path = '/' ) {
	$url = is_ssl() ? set_url_scheme( (string) get_option( 'home' ), 'https' ) : (string) get_option( 'home' );
	return rtrim( $url, '/' ) . '/' . ltrim( $path, '/' );
}

/** ¿Ve esta petición la web nueva? (publicada, o administrador en vista previa) */
function jcg_applies() {
	return jcg_is_live() || current_user_can( 'manage_options' );
}

/** Solo las peticiones normales de páginas que pasan por index.php. */
function jcg_is_front_request() {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() ) {
		return false;
	}
	if ( ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ( defined( 'WP_CLI' ) && WP_CLI ) || ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) ) {
		return false;
	}
	$script = isset( $_SERVER['SCRIPT_NAME'] ) ? basename( (string) $_SERVER['SCRIPT_NAME'] ) : 'index.php';
	if ( 'index.php' !== $script ) {
		return false; // wp-login.php, wp-signup.php, xmlrpc.php…
	}
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	return 'GET' === $method || 'HEAD' === $method;
}

/** Ruta pedida, sin la subcarpeta de WordPress si la hubiera. null = no es de este sitio. */
function jcg_request_path() {
	$uri  = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
	$path = (string) wp_parse_url( $uri, PHP_URL_PATH );
	$base = rtrim( (string) wp_parse_url( jcg_home( '/' ), PHP_URL_PATH ), '/' );
	if ( '' !== $base ) {
		if ( $path !== $base && 0 !== strpos( $path, $base . '/' ) ) {
			return null;
		}
		$path = (string) substr( $path, strlen( $base ) );
	}
	return '' === $path ? '/' : $path;
}

/** Decide si la petición es de la web nueva y, si lo es, la sirve y termina. */
function jcg_route() {
	if ( ! jcg_is_front_request() || ! jcg_applies() ) {
		return;
	}
	$path = jcg_request_path();
	if ( null === $path ) {
		return;
	}

	// www.jorgecamilognecco.com → jorgecamilognecco.com (misma ruta y parámetros).
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( (string) $_SERVER['HTTP_HOST'] ) : '';
	$home = strtolower( (string) wp_parse_url( jcg_home( '/' ), PHP_URL_HOST ) );
	if ( '' !== $home && 'www.' . $home === $host ) {
		$uri = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
		jcg_clean_buffers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
		wp_redirect( 'https://' . $home . $uri, 301, 'Jorge Camilo Gnecco' );
		exit;
	}

	// Portada (sin parámetros propios de WordPress: búsquedas, vistas previas…).
	if ( '/' === $path ) {
		if ( jcg_is_plain_request() ) {
			jcg_send( JCG_DIR . '/pages/index.html', 'text/html; charset=UTF-8', 200 );
		}
		return;
	}

	if ( '/sitemap.xml' === $path ) {
		jcg_send( JCG_DIR . '/pages/sitemap.xml', 'application/xml; charset=UTF-8', 200 );
	}

	// Direcciones de la web anterior que ya no existen.
	$to = jcg_redirect_target( $path );
	if ( null !== $to ) {
		jcg_redirect( $to, 301, false );
	}

	// Páginas de la web nueva: /slug/, /en/slug/, /vision/articulo/…
	if ( ! preg_match( '#^(/[a-z0-9][a-z0-9-]*)+/?$#', $path ) ) {
		return; // wp-content, archivos, etc.: siguen siendo de WordPress o del servidor.
	}
	$dir = JCG_DIR . '/pages' . rtrim( $path, '/' );
	if ( ! is_file( $dir . '/index.html' ) ) {
		return; // Lo resuelve WordPress; si no es nada, jcg_fallback() muestra el 404 nuevo.
	}
	if ( '/' !== substr( $path, -1 ) ) {
		jcg_redirect( $path . '/', 301, true );
	}
	jcg_send( $dir . '/index.html', 'text/html; charset=UTF-8', 200 );
}

/**
 * Publicada, cualquier otra dirección pública de la web anterior (entradas,
 * archivos, adjuntos, búsquedas, páginas de demostración del tema) muestra el
 * 404 de la web nueva. Los usuarios conectados siguen viendo WordPress.
 */
function jcg_fallback() {
	if ( ! jcg_is_live() || is_user_logged_in() || ! jcg_is_front_request() ) {
		return;
	}
	if ( is_robots() || is_favicon() || is_preview() || is_customize_preview() ) {
		return;
	}
	jcg_not_found();
}

/** Destino de una dirección antigua (redirects.json, generado desde vercel.json). */
function jcg_redirect_target( $path ) {
	static $map = null;
	if ( null === $map ) {
		$json = @file_get_contents( JCG_DIR . '/pages/redirects.json' ); // phpcs:ignore
		$map  = $json ? json_decode( $json, true ) : array();
		if ( ! is_array( $map ) ) {
			$map = array();
		}
	}
	$key = '/' === $path ? '/' : rtrim( $path, '/' );
	if ( isset( $map['exact'][ $key ] ) ) {
		return $map['exact'][ $key ];
	}
	if ( ! empty( $map['prefix'] ) ) {
		foreach ( $map['prefix'] as $prefix => $to ) {
			if ( $key === $prefix || 0 === strpos( $key, $prefix . '/' ) ) {
				return $to;
			}
		}
	}
	return null;
}

/** Sin parámetros de WordPress (búsquedas, vistas previas, IDs…). */
function jcg_is_plain_request() {
	$wp_keys = array( 's', 'p', 'page_id', 'preview', 'preview_id', 'preview_nonce', 'attachment_id', 'cat', 'tag', 'author', 'feed', 'm', 'post_type', 'name', 'pagename', 'rest_route', 'sitemap', 'sitemap-subtype', 'sitemap-stylesheet', 'customize_changeset_uuid', 'customize_theme', 'doing_wp_cron', 'litespeed_action' );
	foreach ( $wp_keys as $key ) {
		if ( isset( $_GET[ $key ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return false;
		}
	}
	return true;
}

function jcg_clean_buffers() {
	while ( ob_get_level() > 0 ) {
		ob_end_clean();
	}
}

/** $to puede llevar #ancla. $keep_query: conservar ?utm=… de la petición. */
function jcg_redirect( $to, $status, $keep_query ) {
	$query = isset( $_SERVER['QUERY_STRING'] ) ? (string) $_SERVER['QUERY_STRING'] : '';
	$hash  = '';
	if ( false !== strpos( $to, '#' ) ) {
		list( $to, $hash ) = explode( '#', $to, 2 );
		$hash = '#' . $hash;
	}
	$url = jcg_home( $to ) . ( $keep_query && '' !== $query ? '?' . $query : '' ) . $hash;
	jcg_clean_buffers();
	jcg_drop_cookies();
	header( 'X-LiteSpeed-Cache-Control: no-cache' );
	wp_redirect( $url, $status, 'Jorge Camilo Gnecco' );
	exit;
}

/** La web no usa cookies: a los visitantes sin sesión no se les envía ninguna. */
function jcg_drop_cookies() {
	if ( ! is_user_logged_in() ) {
		header_remove( 'Set-Cookie' );
	}
}

function jcg_not_found() {
	jcg_send( JCG_DIR . '/pages/404.html', 'text/html; charset=UTF-8', 404 );
}

/** Envía un archivo de pages/ con las cabeceras de la web y termina. */
function jcg_send( $file, $type, $status ) {
	jcg_clean_buffers();
	jcg_drop_cookies();
	$cacheable = ( 200 === $status ) && jcg_is_live() && ! is_user_logged_in();
	status_header( $status );
	header( 'Content-Type: ' . $type );
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'X-Frame-Options: DENY' );
	header( 'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()' );
	header( 'Cross-Origin-Opener-Policy: same-origin' );
	// El resto de la política (scripts, imágenes, conexiones) va en el <meta> de cada página.
	header( "Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; object-src 'none'" );
	if ( is_ssl() ) {
		header( 'Strict-Transport-Security: max-age=31536000' );
	}
	if ( $cacheable ) {
		header( 'Cache-Control: public, max-age=0, must-revalidate' );
		header( 'X-LiteSpeed-Cache-Control: public,max-age=604800' );
		header( 'X-LiteSpeed-Tag: ' . jcg_lscache_tags() );
	} else {
		nocache_headers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
	}
	header( 'Content-Length: ' . filesize( $file ) );
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	if ( 'HEAD' !== $method ) {
		readfile( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	exit;
}

function jcg_robots( $output, $is_public ) {
	if ( ! jcg_is_live() || ! $is_public ) {
		return $output;
	}
	return rtrim( $output ) . "\nSitemap: " . jcg_home( '/sitemap.xml' ) . "\n";
}

/** Publicada, el mapa del sitio es el de la web nueva (/sitemap.xml), no el de WordPress. */
function jcg_sitemaps_enabled( $enabled ) {
	return jcg_is_live() ? false : $enabled;
}

/*
 * ───────── Formulario de contacto ─────────
 * Sin cookies, sin guardar datos y sin servicios externos. Protecciones:
 * mismo origen, campo trampa, tiempo mínimo de llenado, límite por visitante
 * y límite global por hora, validación y saneado de cada campo.
 */

function jcg_rest_routes() {
	register_rest_route(
		'jcg/v1',
		'/contacto',
		array(
			'methods'             => 'POST',
			'callback'            => 'jcg_contact',
			'permission_callback' => '__return_true', // Formulario público; las protecciones van en jcg_contact().
		)
	);
}

function jcg_contact_motivos() {
	return array(
		'negocios' => 'Negocios y alianzas',
		'prensa'   => 'Prensa y entrevistas',
		'eventos'  => 'Eventos y conferencias',
		'otro'     => 'Otro',
	);
}

/** Respuesta JSON sin caché. */
function jcg_contact_reply( $code, $status ) {
	$res = new WP_REST_Response( array( 'ok' => 200 === $status, 'code' => $code ), $status );
	$res->header( 'Cache-Control', 'no-store' );
	$res->header( 'X-LiteSpeed-Cache-Control', 'no-cache' );
	return $res;
}

/** Cuenta una petición en una ventana de una hora. Devuelve false si se pasa del límite. */
function jcg_contact_take( $key, $max ) {
	$n = (int) get_transient( $key );
	if ( $n >= $max ) {
		return false;
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );
	return true;
}

/** Quita saltos de línea y caracteres de control (evita inyección de cabeceras). */
function jcg_one_line( $value, $max ) {
	$value = sanitize_text_field( (string) $value );
	$value = preg_replace( '/[\x00-\x1F\x7F]+/u', ' ', $value );
	return trim( mb_substr( (string) $value, 0, $max ) );
}

function jcg_contact( WP_REST_Request $req ) {
	// Solo desde la propia web.
	$origin = (string) $req->get_header( 'origin' );
	$home   = strtolower( (string) wp_parse_url( jcg_home( '/' ), PHP_URL_HOST ) );
	if ( '' !== $origin ) {
		$o = strtolower( (string) wp_parse_url( $origin, PHP_URL_HOST ) );
		if ( $o !== $home && $o !== 'www.' . $home ) {
			return jcg_contact_reply( 'origin', 403 );
		}
	}
	$data = $req->get_json_params();
	if ( ! is_array( $data ) ) {
		return jcg_contact_reply( 'invalid', 400 );
	}

	// Campo trampa lleno o envío en menos de 3 s: se responde «ok» sin enviar nada.
	$t = isset( $data['t'] ) ? (int) $data['t'] : 0;
	if ( ! empty( $data['web'] ) || $t < 3000 ) {
		return jcg_contact_reply( 'ok', 200 );
	}

	// Límite: 5 por visitante y 40 en total por hora.
	$ip     = isset( $_SERVER['REMOTE_ADDR'] ) ? (string) $_SERVER['REMOTE_ADDR'] : '';
	$fwd    = isset( $_SERVER['HTTP_X_FORWARDED_FOR'] ) ? trim( explode( ',', (string) $_SERVER['HTTP_X_FORWARDED_FOR'] )[0] ) : '';
	$client = 'jcg_c_' . md5( $ip . '|' . $fwd );
	if ( ! jcg_contact_take( 'jcg_c_all', 40 ) || ! jcg_contact_take( $client, 5 ) ) {
		return jcg_contact_reply( 'limit', 429 );
	}

	$motivos = jcg_contact_motivos();
	$nombre  = jcg_one_line( isset( $data['nombre'] ) ? $data['nombre'] : '', 120 );
	$org     = jcg_one_line( isset( $data['organizacion'] ) ? $data['organizacion'] : '', 160 );
	$correo  = sanitize_email( isset( $data['correo'] ) ? (string) $data['correo'] : '' );
	$pais    = jcg_one_line( isset( $data['pais'] ) ? $data['pais'] : '', 80 );
	$motivo  = isset( $data['motivo'] ) ? (string) $data['motivo'] : '';
	$mensaje = sanitize_textarea_field( isset( $data['mensaje'] ) ? (string) $data['mensaje'] : '' );
	$mensaje = trim( mb_substr( $mensaje, 0, 4000 ) );
	$idioma  = isset( $data['idioma'] ) && 'en' === $data['idioma'] ? 'en' : 'es';

	if ( mb_strlen( $nombre ) < 2 || ! is_email( $correo ) || ! isset( $motivos[ $motivo ] ) || mb_strlen( $mensaje ) < 10 || true !== ( isset( $data['consentimiento'] ) ? $data['consentimiento'] : false ) ) {
		return jcg_contact_reply( 'invalid', 400 );
	}

	$to = sanitize_email( (string) get_option( JCG_TO_OPTION, '' ) );
	if ( ! is_email( $to ) ) {
		$to = (string) get_option( 'admin_email' );
	}
	$subject = '[jorgecamilognecco.com] ' . $motivos[ $motivo ] . ': ' . $nombre;
	$body    = "Mensaje enviado desde el formulario de contacto de jorgecamilognecco.com\n\n"
		. 'Nombre: ' . $nombre . "\n"
		. 'Organización: ' . ( '' !== $org ? $org : '—' ) . "\n"
		. 'Correo: ' . $correo . "\n"
		. 'País: ' . ( '' !== $pais ? $pais : '—' ) . "\n"
		. 'Motivo: ' . $motivos[ $motivo ] . "\n"
		. 'Idioma de la página: ' . ( 'en' === $idioma ? 'inglés' : 'español' ) . "\n"
		. 'Fecha: ' . wp_date( 'Y-m-d H:i' ) . "\n\n"
		. "Mensaje:\n" . $mensaje . "\n\n"
		. "— Para responder, use «Responder»: el mensaje va al correo de quien escribió.\n";
	$headers = array( 'Content-Type: text/plain; charset=UTF-8', 'Reply-To: ' . $correo );

	if ( ! wp_mail( $to, $subject, $body, $headers ) ) {
		return jcg_contact_reply( 'mail', 500 );
	}
	return jcg_contact_reply( 'ok', 200 );
}

/*
 * Imágenes. Van en wp-content/uploads/jorge-camilo-gnecco-web/img/ (no dentro
 * del plugin): así sobreviven al actualizar el plugin y el ZIP del plugin es
 * pequeño. Se suben por partes desde Ajustes → Web Jorge Camilo Gnecco.
 */

function jcg_img_dir() {
	$up = wp_upload_dir( null, false );
	return trailingslashit( $up['basedir'] ) . JCG_SLUG . '/img';
}

/** Imágenes que la web espera (pages/img-manifest.json: nombre → md5). */
function jcg_img_manifest() {
	$json = @file_get_contents( JCG_DIR . '/pages/img-manifest.json' ); // phpcs:ignore
	$map  = $json ? json_decode( $json, true ) : array();
	return is_array( $map ) ? $map : array();
}

/** Nombres de las imágenes que faltan o no coinciden con esta versión. */
function jcg_img_pending() {
	$dir     = jcg_img_dir();
	$pending = array();
	foreach ( jcg_img_manifest() as $name => $md5 ) {
		$file = $dir . '/' . $name;
		if ( ! is_file( $file ) || md5_file( $file ) !== $md5 ) {
			$pending[] = $name;
		}
	}
	return $pending;
}

function jcg_handle_img_upload() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Sin permiso.' );
	}
	check_admin_referer( 'jcg_upload_img' );
	$back = admin_url( 'options-general.php?page=' . JCG_SLUG );
	$tmp  = isset( $_FILES['jcg_zip']['tmp_name'] ) ? (string) $_FILES['jcg_zip']['tmp_name'] : '';
	if ( '' === $tmp || ! is_uploaded_file( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'jcg_msg', 'nofile', $back ) );
		exit;
	}
	if ( ! class_exists( 'ZipArchive' ) ) {
		wp_safe_redirect( add_query_arg( 'jcg_msg', 'nozip', $back ) );
		exit;
	}
	$zip = new ZipArchive();
	if ( true !== $zip->open( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'jcg_msg', 'badzip', $back ) );
		exit;
	}
	$dir = jcg_img_dir();
	wp_mkdir_p( $dir );
	jcg_img_htaccess( dirname( $dir ) );
	$manifest = jcg_img_manifest();
	$n        = 0;
	for ( $i = 0; $i < $zip->numFiles; $i++ ) {
		$name = (string) $zip->getNameIndex( $i );
		// Solo imágenes planas dentro de img/: nada de subcarpetas, «..» ni otros tipos.
		if ( ! preg_match( '#^img/([a-z0-9][a-z0-9._-]*\.(?:avif|webp|jpe?g|png))$#i', $name, $m ) || false !== strpos( $name, '..' ) ) {
			continue;
		}
		// Y solo las que la web espera, con su huella exacta (ningún otro archivo entra al servidor).
		if ( ! isset( $manifest[ $m[1] ] ) ) {
			continue;
		}
		$stat = $zip->statIndex( $i );
		if ( ! $stat || $stat['size'] > 15 * 1024 * 1024 ) {
			continue;
		}
		$data = $zip->getFromIndex( $i );
		if ( false === $data || md5( $data ) !== $manifest[ $m[1] ] ) {
			continue;
		}
		if ( false !== file_put_contents( $dir . '/' . $m[1], $data ) ) { // phpcs:ignore
			$n++;
		}
	}
	$zip->close();
	jcg_purge_cache();
	wp_safe_redirect( add_query_arg( array( 'jcg_msg' => 'ok', 'jcg_n' => $n ), $back ) );
	exit;
}

/**
 * Tipos, caché y seguridad de la carpeta de imágenes (Apache/LiteSpeed): sin
 * listado de archivos, sin ejecutar scripts y solo se sirven imágenes.
 */
function jcg_img_htaccess( $dir ) {
	$rules = "# Jorge Camilo Gnecco — imágenes de la web. Solo imágenes; nada se ejecuta aquí.\n"
		. "Options -Indexes\n"
		. "<IfModule mod_authz_core.c>\n  <FilesMatch \"\\.(?i:php[0-9]?|phtml|phar|pl|py|cgi|sh|shtml|htm|html|svg|js)$\">\n    Require all denied\n  </FilesMatch>\n</IfModule>\n"
		. "<IfModule mod_mime.c>\n  AddType image/avif .avif\n  AddType image/webp .webp\n</IfModule>\n"
		. "<IfModule mod_headers.c>\n  Header set X-Content-Type-Options \"nosniff\"\n  <FilesMatch \"\\.(avif|webp|jpe?g|png)$\">\n    Header set Cache-Control \"public, max-age=2592000\"\n  </FilesMatch>\n</IfModule>\n";
	$file = $dir . '/.htaccess';
	if ( ! is_file( $file ) || file_get_contents( $file ) !== $rules ) { // phpcs:ignore
		file_put_contents( $file, $rules ); // phpcs:ignore
	}
	foreach ( array( $dir, $dir . '/img' ) as $d ) {
		if ( is_dir( $d ) && ! is_file( $d . '/index.php' ) ) {
			file_put_contents( $d . '/index.php', "<?php\n// Silence is golden.\n" ); // phpcs:ignore
		}
	}
}

/**
 * Etiquetas de caché: «Purgar todo» de LiteSpeed Cache purga la etiqueta
 * «{prefijo}_»; las páginas de este plugin no pasan por LiteSpeed Cache, así
 * que se les pone a mano.
 */
function jcg_lscache_tags() {
	$tags = array( 'jcg' );
	if ( defined( 'LSWCP_TAG_PREFIX' ) ) {
		$prefix = LSWCP_TAG_PREFIX . ( is_multisite() ? get_current_blog_id() : '' ) . '_';
		$tags[] = $prefix;
		$tags[] = $prefix . 'jcg';
	}
	return implode( ',', $tags );
}

/** Vacía la caché de LiteSpeed al publicar, ocultar o actualizar. */
function jcg_purge_cache() {
	do_action( 'litespeed_purge_all' );
	do_action( 'litespeed_purge', 'jcg' );
}

function jcg_admin_init() {
	register_setting(
		'jcg',
		JCG_OPTION,
		array(
			'type'              => 'boolean',
			'default'           => false,
			'sanitize_callback' => 'jcg_sanitize_bool',
		)
	);
	register_setting(
		'jcg',
		JCG_TO_OPTION,
		array(
			'type'              => 'string',
			'default'           => '',
			'sanitize_callback' => 'sanitize_email',
		)
	);
	if ( get_option( 'jcg_version' ) !== JCG_VERSION ) {
		update_option( 'jcg_version', JCG_VERSION, false );
		if ( is_dir( jcg_img_dir() ) ) {
			jcg_img_htaccess( dirname( jcg_img_dir() ) );
		}
		jcg_purge_cache();
	}
}

function jcg_sanitize_bool( $value ) {
	return ! empty( $value );
}

function jcg_admin_menu() {
	add_options_page( 'Web Jorge Camilo Gnecco', 'Web Jorge Camilo Gnecco', 'manage_options', JCG_SLUG, 'jcg_settings_page' );
}

function jcg_action_links( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=' . JCG_SLUG ) ) . '">Ajustes</a>' );
	return $links;
}

function jcg_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$live    = jcg_is_live();
	$total   = count( jcg_img_manifest() );
	$pending = jcg_img_pending();
	$to      = (string) get_option( JCG_TO_OPTION, '' );
	$msg     = isset( $_GET['jcg_msg'] ) ? sanitize_key( $_GET['jcg_msg'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$msgs    = array(
		'ok'     => 'Paquete subido: ' . ( isset( $_GET['jcg_n'] ) ? absint( $_GET['jcg_n'] ) : 0 ) . ' imágenes guardadas.', // phpcs:ignore
		'nofile' => 'No llegó ningún archivo. Elija el ZIP de imágenes e inténtelo de nuevo.',
		'nozip'  => 'El servidor no tiene la extensión ZipArchive de PHP.',
		'badzip' => 'El archivo no es un ZIP válido.',
	);
	?>
	<div class="wrap">
		<h1>Web Jorge Camilo Gnecco</h1>
		<?php if ( isset( $msgs[ $msg ] ) ) : ?>
			<div class="notice notice-<?php echo 'ok' === $msg ? 'success' : 'error'; ?>"><p><?php echo esc_html( $msgs[ $msg ] ); ?></p></div>
		<?php endif; ?>
		<p>
			Estado:
			<strong><?php echo $live ? 'publicada para todos los visitantes' : 'vista previa (solo administradores conectados)'; ?></strong>
		</p>
		<p id="jcg-img-status">
			Imágenes:
			<strong><?php echo esc_html( ( $total - count( $pending ) ) . ' de ' . $total ); ?></strong>
			<?php echo $pending ? '— faltan ' . count( $pending ) . '. Suba los paquetes de imágenes.' : '— completas.'; ?>
		</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" enctype="multipart/form-data">
			<input type="hidden" name="action" value="jcg_upload_img" />
			<?php wp_nonce_field( 'jcg_upload_img' ); ?>
			<label>Paquete de imágenes (ZIP): <input type="file" name="jcg_zip" id="jcg-zip" accept=".zip,application/zip" /></label>
			<?php submit_button( 'Subir imágenes', 'secondary', 'jcg-upload', false ); ?>
		</form>
		<hr />
		<p>
			<a href="<?php echo esc_url( jcg_home( '/' ) ); ?>" target="_blank" rel="noopener">Ver la web</a>
		</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'jcg' ); ?>
			<p>
				<label for="jcg-to"><strong>Correo que recibe el formulario de contacto</strong></label><br />
				<input type="email" class="regular-text" id="jcg-to" name="<?php echo esc_attr( JCG_TO_OPTION ); ?>" value="<?php echo esc_attr( $to ); ?>" placeholder="<?php echo esc_attr( (string) get_option( 'admin_email' ) ); ?>" />
				<br /><span class="description">Vacío = el correo de administración de WordPress. Los mensajes no se guardan en el sitio.</span>
			</p>
			<p>
				<label>
					<input type="checkbox" name="<?php echo esc_attr( JCG_OPTION ); ?>" value="1" <?php checked( $live ); ?> />
					Publicar la web nueva para todos los visitantes
				</label>
			</p>
			<?php submit_button( 'Guardar' ); ?>
		</form>
		<p class="description">
			Versión <?php echo esc_html( JCG_VERSION ); ?>. El escritorio de WordPress, los usuarios y el correo no cambian.
			Al desactivar el plugin vuelve la web anterior.
		</p>
	</div>
	<?php
}

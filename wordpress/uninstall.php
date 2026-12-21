<?php
// Al borrar el plugin se conservan «jcg_live» (publicada o no) y el correo de
// destino del formulario: si se borra y se sube de nuevo, la web sigue igual.
// Las imágenes de wp-content/uploads/jorge-camilo-gnecco-web/ también se conservan.
defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'jcg_version' );

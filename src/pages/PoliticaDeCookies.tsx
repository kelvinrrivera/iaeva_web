import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';

const PoliticaDeCookies = () => {
  return (
    <PageLayout>
      <SEOHead 
        title="Política de cookies | IAEVA"
        description="Política de cookies de IAEVA: información sobre cómo utilizamos cookies y tecnologías similares en nuestra plataforma."
        canonicalUrl="/politica-de-cookies"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">Política de cookies</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Fecha de última actualización: 25 de diciembre de 2026
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. ¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tableta o móvil) cuando visitas un sitio web. Las cookies son ampliamente utilizadas para hacer que los sitios web funcionen de manera más eficiente, proporcionar información a los propietarios del sitio y mejorar la experiencia del usuario.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Qué guarda este sitio en tu navegador</h2>
            <p>Solo tu preferencia de idioma. Es necesaria para mostrarte la web en el idioma que eliges:</p>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>i18next</strong> (cookie): recuerda el idioma. Se borra al cerrar el navegador.</li>
              <li><strong>i18nextLng</strong> (almacenamiento local): recuerda el idioma para tu próxima visita. Se queda hasta que borres los datos del sitio.</li>
            </ul>
            <p>No usamos cookies de publicidad, de seguimiento ni de redes sociales.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Servicios de terceros</h2>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>Cloudflare:</strong> aloja y protege esta web, y cuenta las visitas con Cloudflare Web Analytics. Mide páginas vistas, país, tipo de dispositivo, página de procedencia y velocidad de carga, sin cookies y sin guardar nada en tu navegador. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">Política de privacidad de Cloudflare</a>.</li>
              <li><strong>Google Fonts:</strong> sirve las tipografías. Al cargarlas, Google recibe tu dirección IP. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">Política de privacidad de Google</a>.</li>
            </ul>
            <p>La aplicación de IAEVA (app.iaeva.com) tiene su propia <a href="https://app.iaeva.com/cookies" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">política de cookies</a>.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Cómo borrarlas o bloquearlas</h2>
            <p className="mb-6">Puedes borrar o bloquear estos datos desde los ajustes de tu navegador. La web seguirá funcionando, pero no recordará tu idioma.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Cambios en nuestra política de cookies</h2>
            <p>
              Podemos actualizar nuestra Política de Cookies ocasionalmente. Te avisaremos de cualquier cambio publicando la nueva Política de Cookies en esta página. Te recomendamos que consultes periódicamente esta Política de Cookies para estar informado sobre cómo utilizamos las cookies.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Contacto</h2>
            <p className="mb-6">
              Si tienes alguna pregunta sobre nuestra Política de Cookies, escríbenos a:
            </p>
            <p className="mb-8">
              <strong>Kelvin Rivera — KelvinScale</strong><br />
              Empresario individual (micro-entrepreneur), Francia<br />
              Email: <a href="mailto:contacto@kelvinscale.net" className="text-iaeva-blue hover:underline">contacto@kelvinscale.net</a><br />
            </p>
            
            <hr className="my-12 border-gray-300" />
            
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Kelvin Rivera (KelvinScale) - Todos los derechos reservados.
            </p>
          </div>
        </div>
    </div>
    </PageLayout>
  );
};

export default PoliticaDeCookies;

import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';

const PolitiqueDesCookies = () => {
  return (
    <PageLayout>
      <SEOHead 
        title="Politique des cookies | IAEVA"
        description="Politique des cookies d'IAEVA: informations sur la façon dont nous utilisons les cookies et technologies similaires sur notre plateforme."
        canonicalUrl="/politique-des-cookies"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">Politique des cookies</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Date de dernière mise à jour: 25 décembre 2026
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Que sont les cookies?</h2>
            <p>
              Les cookies sont de petits fichiers texte qui sont stockés sur votre appareil (ordinateur, tablette ou mobile) lorsque vous visitez un site web. Les cookies sont largement utilisés pour faire fonctionner les sites web de manière plus efficace, fournir des informations aux propriétaires du site et améliorer l'expérience utilisateur.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Ce que ce site enregistre dans votre navigateur</h2>
            <p>Uniquement votre préférence de langue. Elle est nécessaire pour afficher le site dans la langue choisie :</p>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>i18next</strong> (cookie) : mémorise la langue. Il est supprimé à la fermeture du navigateur.</li>
              <li><strong>i18nextLng</strong> (stockage local) : mémorise la langue pour votre prochaine visite. Il reste jusqu'à ce que vous effaciez les données du site.</li>
            </ul>
            <p>Nous n'utilisons pas de cookies publicitaires, de suivi ni de réseaux sociaux.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Services tiers</h2>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>Cloudflare :</strong> héberge et protège ce site, et compte les visites avec Cloudflare Web Analytics. Il mesure les pages vues, le pays, le type d'appareil, la page de provenance et la vitesse de chargement, sans cookies et sans rien enregistrer dans votre navigateur. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">Politique de confidentialité de Cloudflare</a>.</li>
              <li><strong>Google Fonts :</strong> fournit les polices. Lors de leur chargement, Google reçoit votre adresse IP. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">Politique de confidentialité de Google</a>.</li>
            </ul>
            <p>L'application IAEVA (app.iaeva.com) a sa propre <a href="https://app.iaeva.com/cookies" target="_blank" rel="noopener noreferrer" className="text-iaeva-blue hover:underline">politique de cookies</a>.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Comment les supprimer ou les bloquer</h2>
            <p className="mb-6">Vous pouvez supprimer ou bloquer ces données dans les réglages de votre navigateur. Le site continuera de fonctionner, mais ne se souviendra pas de votre langue.</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Modifications de notre politique de cookies</h2>
            <p>
              Nous pouvons mettre à jour notre Politique de Cookies occasionnellement. Nous vous informerons de tout changement en publiant la nouvelle Politique de Cookies sur cette page. Nous vous recommandons de consulter périodiquement cette Politique de Cookies pour être informé de la façon dont nous utilisons les cookies.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Contact</h2>
            <p className="mb-6">
              Si vous avez des questions concernant notre Politique de Cookies, contactez-nous à:
            </p>
            <p className="mb-8">
              <strong>Kelvin Rivera — KelvinScale</strong><br />
              Entrepreneur individuel (micro-entrepreneur), France<br />
              Email: <a href="mailto:contacto@kelvinscale.net" className="text-iaeva-blue hover:underline">contacto@kelvinscale.net</a><br />
            </p>
            
            <hr className="my-12 border-gray-300" />
            
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Kelvin Rivera (KelvinScale) - Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default PolitiqueDesCookies; 
// Importar el CSS del blog si es necesario
import '@/lib/blog/blog.css';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getAllPostsMetadata, PostMeta } from '@/lib/blog/blog-metadata';
import SEOHead from '@/components/shared/SEOHead';
import { BookOpen } from 'lucide-react';

// Categorías del blog: las que usan los artículos, de la más a la menos frecuente
// Lo más reciente primero, contando las actualizaciones: un artículo rehecho es tan actual como uno nuevo
const ALL_POSTS = [...getAllPostsMetadata('es')].sort(
  (a, b) => (b.updated || b.date).localeCompare(a.updated || a.date) || b.date.localeCompare(a.date),
);
const blogCategories = Object.entries(
  ALL_POSTS.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {}),
)
  .sort((a, b) => b[1] - a[1])
  .map(([c]) => c);

// Fecha fija en español (no la del navegador) y a mediodía, para que la zona horaria no la mueva de día
const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

// Componente para la tarjeta del artículo
const BlogPostCard = ({ post }: { post: PostMeta }) => {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="block group overflow-hidden rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 bg-primary/90 text-white text-xs font-medium py-1 px-2">
          {post.category}
        </div>
      </div>
      <div className="p-5 bg-white dark:bg-gray-800">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary">
          {post.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
          {post.description}
        </p>
        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          {post.updated && post.updated > post.date ? (
            <span>
              Actualizado el <time dateTime={post.updated}>{fmtDate(post.updated)}</time>
            </span>
          ) : (
            <time dateTime={post.date}>{fmtDate(post.date)}</time>
          )}
          <span>{post.readingTime}</span>
        </div>
      </div>
    </Link>
  );
};

// Página principal del blog
const BlogPage = () => {
  const { t } = useTranslation(['blog', 'common']);
  const [filteredPosts, setFilteredPosts] = useState<PostMeta[]>(ALL_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Filtrar por categoría
  const filterByCategory = (category: string) => {
    setSelectedCategory(category);
    if (category === '') {
      setFilteredPosts(ALL_POSTS);
    } else {
      setFilteredPosts(ALL_POSTS.filter(post => post.category === category));
    }
  };

  return (
    <>
      <SEOHead
        title={t('meta.title')}
        description={t('meta.description')}
        keywords={t('meta.keywords')}
        canonicalUrl="/blog"
        structuredData={[{
          "@context": "https://schema.org",
          "@type": "Blog",
          "headline": t('meta.title'),
          "description": t('meta.description'),
          "url": "https://iaeva.com/blog",
          "image": "https://iaeva.com/logo/og-image.png",
          "publisher": {
            "@type": "Organization",
            "name": "IAEVA",
            "logo": {
              "@type": "ImageObject",
              "url": "https://iaeva.com/logo/logo.png"
            }
          },
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": filteredPosts.map((post, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": `https://iaeva.com/blog/${post.slug}`
            }))
          },
          "inLanguage": "es"
        }]}
      />

      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />

        {/* Header del Blog */}
        <section className="py-16 bg-gradient-to-br from-white via-blue-100 to-green-100">
          <div className="text-center py-8 max-w-3xl mx-auto px-4">
            <div className="bg-white/10 p-2 inline-block rounded-full mb-4">
              <BookOpen className="h-6 w-6 text-gray-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-600 mb-6">
              {t('header.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t('header.subtitle')}
            </p>
          </div>
        </section>

        {/* Contenido principal */}
        <main className="flex-grow container mx-auto px-4 py-12">
          {/* Filtros */}
          <div className="mb-10">
            <div className="flex items-center justify-center flex-wrap gap-2">
              <button
                onClick={() => filterByCategory('')}
                className={`px-4 py-2 rounded-full text-sm ${selectedCategory === ''
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                  }`}
              >
                {t('filters.all')}
              </button>

              {blogCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => filterByCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm ${selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de artículos */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('no_posts')}
              </p>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogPage; 
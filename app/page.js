// app/page.js
// Page d'accueil - Server Component qui affiche les produits

import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '12px', fontWeight: 'bold', margin: 0 }}>
          🛍️ Mini Shop Demo
        </h1>
        <p style={{ fontSize: '18px', margin: '12px 0 0 0' }}>
          Serverless + CI/CD + Production
        </p>
      </div>

      {/* Info Box */}
      <div style={{
        background: '#e0f2fe',
        border: '2px solid #0284c7',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '30px'
      }}>
        <h2 style={{ fontSize: '20px', marginBottom: '12px', color: '#0c4a6e', margin: '0 0 12px 0' }}>
          ℹ️ Technologies Utilisées
        </h2>
        <ul style={{ lineHeight: '1.8', color: '#0c4a6e', margin: 0, paddingLeft: '20px' }}>
          <li><strong>Next.js 14</strong> - Framework React avec Serverless</li>
          <li><strong>Prisma</strong> - ORM pour PostgreSQL</li>
          <li><strong>Neon</strong> - Base de données cloud</li>
          <li><strong>GitHub Actions</strong> - CI/CD automatique</li>
          <li><strong>Vercel</strong> - Déploiement en production</li>
        </ul>
      </div>

      {/* Liste des produits */}
      <h2 style={{ fontSize: '28px', marginBottom: '24px', fontWeight: 'bold' }}>
        📦 Produits ({products.length})
      </h2>

      {products.length === 0 ? (
        <div style={{
          background: '#fef3c7',
          border: '2px solid #f59e0b',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '18px', marginBottom: '16px' }}>
            Aucun produit pour le moment
          </p>
          <p style={{ fontSize: '14px', color: '#92400e', margin: 0 }}>
            Ajoute des produits via : npx prisma db seed
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {products.map((product) => (
            <div key={product.id} style={{
              background: 'white',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: 'bold', margin: '0 0 12px 0' }}>
                {product.name}
              </h3>
              {product.description && (
                <p style={{ color: '#6b7280', marginBottom: '16px', fontSize: '14px', lineHeight: '1.5' }}>
                  {product.description}
                </p>
              )}
              <div style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '16px'
              }}>
                <div style={{ fontSize: '24px', color: '#2563eb', fontWeight: 'bold' }}>
                  {product.price.toFixed(2)} TND
                </div>
                <div style={{ 
                  padding: '4px 12px',
                  borderRadius: '12px',
                  background: product.inStock ? '#dcfce7' : '#fee2e2',
                  color: product.inStock ? '#166534' : '#991b1b',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {product.inStock ? '✓ En stock' : '✗ Rupture'}
                </div>
              </div>
              <div style={{ 
                fontSize: '12px',
                color: '#9ca3af',
                marginTop: '12px'
              }}>
                Ajouté le {new Date(product.createdAt).toLocaleDateString('fr-FR')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* API Info */}
      <div style={{
        background: '#f3f4f6',
        padding: '24px',
        borderRadius: '8px',
        marginTop: '40px'
      }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px', fontWeight: 'bold', margin: '0 0 16px 0' }}>
          🔗 API Endpoints
        </h3>
        <div style={{ fontFamily: 'monospace', fontSize: '14px', lineHeight: '2' }}>
          <div><strong style={{ color: '#059669' }}>GET</strong> /api/products - Liste tous les produits</div>
          <div><strong style={{ color: '#2563eb' }}>POST</strong> /api/products - Créer un produit</div>
          <Link href="/products" style={{ color: '#3b82f6', textDecoration: 'underline' }}>
            Voir la page de création de produit
          </Link>
        </div>
      </div>
    </div>
  );
}

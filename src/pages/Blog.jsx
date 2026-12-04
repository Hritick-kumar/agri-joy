import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';

export default function Blog() {
  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-agri text-white py-16 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            Agronomy Research & SOPs
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Farmer Knowledge Hub & Case Studies
          </h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg">
            Practical guides on high-yield mushroom cultivation, contamination prevention, organic soil nourishment, and government subsidy application checklists.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm card-hover flex flex-col justify-between"
              >
                <div className="p-7">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                    <span className={`font-bold px-2.5 py-0.5 rounded ${post.tagColor}`}>{post.tag}</span>
                    <span>• {post.readTime}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="px-7 pb-7 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold text-slate-500">By {post.author}</span>
                  <Link
                    to={post.link}
                    className="text-xs font-bold text-agri-700 hover:text-agri-900 flex items-center gap-1"
                  >
                    {post.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

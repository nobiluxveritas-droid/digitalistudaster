import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

export default function PageNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-light-orange flex items-center justify-center mx-auto mb-6">
          <Search className="w-10 h-10 text-pulse-orange" />
        </div>
        <h1 className="text-6xl font-black text-deep-purple mb-4">404</h1>
        <p className="text-xl font-semibold text-graphite mb-2">Az oldal nem található</p>
        <p className="text-muted-foreground mb-8">
          A keresett oldal nem létezik vagy áthelyezésre került.
        </p>
        <Link to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pulse-orange text-white rounded-xl font-semibold hover:bg-pulse-orange/90 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Vissza a főoldalra
        </Link>
      </div>
    </div>
  );
}
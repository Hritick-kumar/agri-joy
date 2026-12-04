import React from 'react';
import { Leaf, ShieldAlert, Dna, Nut, FlaskConical, PackageCheck } from 'lucide-react';

const ICON_MAP = {
  Leaf,
  ShieldAlert,
  Dna,
  Nut,
  FlaskConical,
  PackageCheck,
};

export default function ProductIcon({ name, className = 'w-12 h-12' }) {
  const Icon = ICON_MAP[name] || Leaf;
  return <Icon className={className} />;
}

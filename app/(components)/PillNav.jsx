// 

// components/PillNav.jsx
'use client'; // Marks this as a Client Component

import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Or usePathname for full path matching
import React from 'react';

const navItems = [
  { id: 1, title: 'Home', href: '/', segment: null },
  { id: 2, title: 'About', href: '/about', segment: 'about' },
  { id: 3, title: 'Projects', href: '/projects', segment: 'projects' },
  { id: 4, title: 'Contact', href: '/contact', segment: 'contact' },
];

const PillNav = ({ className }) => {
  const activeSegment = usePathname();

  return (
    <nav className={className}>
      <div className="flex space-x-2 bg-[#0f0f1a] p-1 shadow-inner border border-[#ffffff10] rounded-full">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeSegment === item.segment
                ? 'bg-[#c77dff] text-[#07070f] shadow-md'
                : 'text-gray-300 hover:bg-[#1e1e30]'
            }`}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default PillNav;

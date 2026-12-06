"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#work", label: "作品" },
  { href: "/#experience", label: "经历" },
  { href: "/#talks", label: "演讲" },
  { href: "/articles", label: "文章" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="主导航">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>宋科儒<span className="brand-role">AI 研发工程师</span></Link>
          <div className="nav-links">
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
          <div className="nav-actions">
            <a className="github-link" href="https://github.com/keru-s" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <button type="button" className="menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? "关闭菜单" : "打开菜单"} aria-expanded={open} aria-controls="mobile-menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>
      {open ? <div className="mobile-menu" id="mobile-menu"><nav aria-label="移动端导航">{navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<span>↗</span></Link>)}<a href="https://github.com/keru-s" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>GitHub<Github size={18} /></a></nav></div> : null}
    </>
  );
}

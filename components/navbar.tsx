"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#work", label: "代表项目" },
  { href: "/#output", label: "公开输出" },
  { href: "/#career", label: "职业履历" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={cn("site-header", (scrolled || open) && "is-scrolled")}>
        <nav className="site-nav" aria-label="主导航">
          <Link href="/" className="site-brand" onClick={() => setOpen(false)}>宋科儒</Link>
          <div className="site-nav__links">
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
          <a className="site-github" href="https://github.com/keru-s" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <button type="button" className="site-menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? "关闭菜单" : "打开菜单"} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>
      {open ? <div className="site-mobile-menu"><nav aria-label="移动端导航">{navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<span>↗</span></Link>)}<a href="https://github.com/keru-s" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>GitHub<Github size={18} /></a></nav></div> : null}
    </>
  );
}

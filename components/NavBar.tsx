"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

const NavBar = () => {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
          <p>Dev event</p>
        </Link>
        <ul>
          <Link href="/" onClick={() => posthog.capture("nav_link_clicked", { label: "Home" })}>Home</Link>
          <Link href="/home" onClick={() => posthog.capture("nav_link_clicked", { label: "Events" })}>Events</Link>
          <Link href="/home" onClick={() => posthog.capture("nav_link_clicked", { label: "Create Event" })}>Create Event</Link>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;

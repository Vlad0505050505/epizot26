import Link from "next/link";
import logoImg from "@/assets/logo.png";
import classes from "./main-header.module.css";
import Image from "next/image";
import MainHeaderBg from "./main-header-background";

import NavLink from "./nav-link";
export default function MainHeader() {

  return (
    <>
      <MainHeaderBg />
      <header className={classes.header}>
        <Link href="/" className={classes.logo}>
          <Image src={logoImg} priority />
          NextLevel Food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href="/meals">Brows meals</NavLink>
            </li>
            <li>
              <NavLink href="/community">Foddis</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

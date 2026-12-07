import Link from "next/link";
import { auth } from "@/auth";
import { Avatar, Brand, BrandIcon, Inner, Links, LoginLink, Nav, NavLink, ProfileLink } from "@/components/Navbar.styles";

export default async function Navbar() {
    // check current login state
    const session = await auth();

    return (
        <Nav>
            <Inner>
                {/* logo */}
                <Brand href="/">
                    <BrandIcon src="/favicon.ico" alt="" aria-hidden="true" />
                    <span>Campus Cart</span>
                </Brand>

                {/* navigation links to pages */}
                <Links>
                    <NavLink href="/">
                        Browse All
                    </NavLink>
                    <NavLink href="/search">
                        Search
                    </NavLink>
                    <NavLink href="/sell">
                        + Sell Item
                    </NavLink>

                    {/* show profile if logged in or login button if signed out */}
                    {session?.user ? (
                        <ProfileLink href="/profile">
                            {session.user.image && (
                                <Avatar src={session.user.image} alt="Avatar" />
                            )}
                            <span>Profile</span>
                        </ProfileLink>
                    ) : (
                        <LoginLink href="/login">
                            Login
                        </LoginLink>
                    )}
                </Links>
            </Inner>
        </Nav>
    );
}
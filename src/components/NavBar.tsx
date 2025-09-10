import React from "react";

interface NavbarProps {
	active: "search" | "watchlist";
	onNav: (tab: "search" | "watchlist") => void;
}

const Navbar: React.FC<NavbarProps> = ({ active, onNav }) => {
	return (
		<nav className="navbar">
			<div className="navbar-logo">🍿 UsePopcorn</div>
			<ul className="navbar-links">
				<li>
					<button
						className={`navbar-link${active === "search" ? " active" : ""}`}
						onClick={() => onNav("search")}
					>
						Search
					</button>
				</li>
				<li>
					<button
						className={`navbar-link${active === "watchlist" ? " active" : ""}`}
						onClick={() => onNav("watchlist")}
					>
						View Watchlist
					</button>
				</li>
			</ul>
		</nav>
	);
};

export default Navbar;

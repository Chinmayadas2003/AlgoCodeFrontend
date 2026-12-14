import { Link } from 'react-router-dom';

type NavbarProps = {
    isDrawerOpen: boolean;
    onDrawerToggle: () => void;
};

function Navbar({ isDrawerOpen, onDrawerToggle }: NavbarProps) {
    return (
        <div className="navbar bg-base-100 border-b-2 h-[55px]">
            <div className="navbar-start">
                <button
                    type="button"
                    className="btn btn-ghost btn-circle"
                    aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isDrawerOpen}
                    aria-controls="app-navigation"
                    onClick={onDrawerToggle}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                </button>
            </div>
            <div className="navbar-center">
                <Link to="/problems/list" className="btn btn-ghost text-xl">AlgoCode</Link>
            </div>
            <div className="navbar-end">
                <div className="dropdown dropdown-end">
                    <button type="button" aria-label="Notifications, 8 unread" className="btn btn-ghost btn-circle">
                        <span className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            <span className="badge badge-sm indicator-item">8</span>
                        </span>
                    </button>
                    <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-52 bg-base-100 shadow" />
                </div>
                <div className="dropdown dropdown-end">
                    <button type="button" aria-label="Open profile menu" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img alt="User profile" src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                        </div>
                    </button>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        <li>
                            <button type="button" className="justify-between">
                                Profile
                                <span className="badge">New</span>
                            </button>
                        </li>
                        <li><button type="button">Settings</button></li>
                        <li><button type="button">Logout</button></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Navbar;

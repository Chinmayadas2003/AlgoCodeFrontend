import { NavLink } from 'react-router-dom';

function SideBar({ onNavigate }: { onNavigate: () => void }) {
    return (
        <div className="drawer-side z-20">
            <label htmlFor="my-drawer" aria-label="Close navigation menu" className="drawer-overlay"></label>
            <nav id="app-navigation" aria-label="Main navigation">
                <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content">
                    <li>
                        <NavLink to="/problems/list" onClick={onNavigate}>
                            Problem list
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/problem" onClick={onNavigate}>
                            Knight Probability
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default SideBar;

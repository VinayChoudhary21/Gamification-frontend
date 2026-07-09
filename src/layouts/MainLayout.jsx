import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar/Sidebar';
import Navbar from '../components/layout/Navbar/Navbar';

const MainLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const sidebarWidth = collapsed ? 'lg:pl-16' : 'lg:pl-52';

    return (
        <div className="min-h-screen bg-dark-900 flex">
            {/* Mobile overlay */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-30 lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar – always visible on lg+, drawer on mobile */}
            <div
                className={`
          fixed left-0 top-0 h-screen z-40 transition-transform duration-300
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
            >
                <Sidebar
                    collapsed={collapsed}
                    onToggle={() => setCollapsed((prev) => !prev)}
                />
            </div>

            {/* Main content */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarWidth}`}>
                <Navbar onMenuToggle={() => setMobileSidebarOpen((prev) => !prev)} />
                <main className="flex-1 overflow-y-auto p-2 lg:p-3">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;

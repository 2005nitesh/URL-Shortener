import Header from "@/components/header";
import { Outlet } from "react-router-dom";

function AppLayout() {
    return (
        <div className="min-h-screen flex flex-col">

            <Header />
            
            <main className="flex-1">
                <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
                    <Outlet />
                </div>
            </main>

            <footer className="p-10 text-center bg-gray-800 text-white">
                Made with ❤️ by Nitesh
            </footer>

        </div>
    );
}

export default AppLayout;

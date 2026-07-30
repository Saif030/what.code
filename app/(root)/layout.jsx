import Navbar from "@/modules/home/components/Navbar.jsx";
import { Lato } from "next/font/google";
import { UserRole } from "@/modules/auth/actions";

const lato = Lato({
  weight: ["100","300","400"],
  subsets: ["latin"],
});

async function RootLayout({children}){
    const userRole = await UserRole();
    return (
        <main className={`flex flex-col min-h-screen max-h-screen ${lato.className}`}>
        <Navbar userRole={userRole}/>
        <div className="flex-1 flex flex-col">
            {children}
        </div>
        </main>
    )
}


export default RootLayout;